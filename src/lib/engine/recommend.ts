import { prisma } from "@/lib/prisma";
import type {
  DataSourceStatus,
  RecommendationDTO,
  RecommendationStatus,
  RecommendationsResponse,
} from "@/lib/types";

type RuleWithSources = Awaited<
  ReturnType<typeof loadRules>
>[number];

type EnvWithRelations = Awaited<ReturnType<typeof loadEnvironment>>;

async function loadRules() {
  return prisma.rule.findMany({
    include: {
      requiredSources: { include: { dataSource: true } },
      optionalSources: { include: { dataSource: true } },
    },
  });
}

async function loadEnvironment(environmentId: string) {
  return prisma.environment.findUniqueOrThrow({
    where: { id: environmentId },
    include: {
      dataSources: { include: { dataSource: true } },
      priorities: { orderBy: { rank: "asc" } },
    },
  });
}

function scoreRule(
  rule: RuleWithSources,
  env: EnvWithRelations
): { score: number; justification: string; status: RecommendationStatus } {
  const envSourceMap = new Map<string, DataSourceStatus>(
    env.dataSources.map((eds) => [
      eds.dataSourceId,
      eds.status as DataSourceStatus,
    ])
  );
  const envPlatforms = new Set(
    env.platforms.split(",").map((p) => p.trim()).filter(Boolean)
  );
  const envPrioritySet = new Set(env.priorities.map((p) => p.priority));

  // Group required sources by groupIndex (OR within group, AND between groups)
  const groups = new Map<number, typeof rule.requiredSources>();
  for (const rs of rule.requiredSources) {
    const g = rs.groupIndex ?? 0;
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(rs);
  }

  const justificationParts: string[] = [];
  let allGroupsOnboarded = true;
  let allGroupsPresent = true;
  let someGroupsSatisfied = false;

  for (const sources of groups.values()) {
    const onboardedInGroup = sources.filter(
      (s) => envSourceMap.get(s.dataSourceId) === "onboarded"
    );
    const presentInGroup = sources.filter(
      (s) =>
        envSourceMap.get(s.dataSourceId) === "onboarded" ||
        envSourceMap.get(s.dataSourceId) === "available"
    );

    if (onboardedInGroup.length === 0) allGroupsOnboarded = false;
    if (presentInGroup.length === 0) {
      allGroupsPresent = false;
    } else {
      someGroupsSatisfied = true;
    }
  }

  // ─── 1. Base score from required sources ─────────────────────────────────
  let baseScore = 0;
  if (rule.requiredSources.length === 0) {
    // Rule has no required sources — always applicable
    baseScore = 50;
    justificationParts.push("No mandatory data sources required for this rule.");
  } else if (allGroupsOnboarded) {
    baseScore = 50;
    justificationParts.push("All required data sources are onboarded in your SIEM.");
  } else if (allGroupsPresent) {
    baseScore = 25;
    justificationParts.push(
      "Required data sources exist in your environment but are not fully onboarded in your SIEM yet."
    );
  } else if (someGroupsSatisfied) {
    baseScore = 10;
    justificationParts.push(
      "Only some required data sources are present — coverage will be partial."
    );
  } else {
    baseScore = 0;
    const missingNames = rule.requiredSources
      .slice(0, 3)
      .map((s) => s.dataSource.name)
      .join(", ");
    justificationParts.push(
      `Critical required data sources are missing (e.g. ${missingNames}).`
    );
  }

  // ─── 2. Optional source bonus (+5 each, max +20) ─────────────────────────
  let optionalBonus = 0;
  const matchedOptional: string[] = [];
  for (const os of rule.optionalSources) {
    if (envSourceMap.get(os.dataSourceId) === "onboarded" && optionalBonus < 20) {
      optionalBonus += 5;
      matchedOptional.push(os.dataSource.name);
    }
  }
  if (matchedOptional.length > 0) {
    justificationParts.push(
      `Enrichment sources available: ${matchedOptional.join(", ")}.`
    );
  }

  // ─── 3. Risk priority bonus (+10 each, max +20) ──────────────────────────
  let priorityBonus = 0;
  const matchedPriorities: string[] = [];
  const rulePriorityTags = rule.riskTags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  for (const tag of rulePriorityTags) {
    if (envPrioritySet.has(tag) && priorityBonus < 20) {
      priorityBonus += 10;
      matchedPriorities.push(tag.replace(/_/g, " "));
    }
  }
  if (matchedPriorities.length > 0) {
    justificationParts.push(
      `Aligns with your declared risk priorities: ${matchedPriorities.join(", ")}.`
    );
  }

  // ─── 4. Platform bonus (+5 each, max +10) ─────────────────────────────────
  let platformBonus = 0;
  const rulePlatforms = rule.platforms
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  for (const platform of rulePlatforms) {
    if (envPlatforms.has(platform) && platformBonus < 10) {
      platformBonus += 5;
    }
  }

  const totalScore = Math.min(
    baseScore + optionalBonus + priorityBonus + platformBonus,
    100
  );

  let status: RecommendationStatus;
  if (totalScore >= 60) status = "highly_recommended";
  else if (totalScore >= 30) status = "partially_recommended";
  else status = "not_recommended";

  return {
    score: totalScore,
    status,
    justification: justificationParts.join(" "),
  };
}

export async function generateRecommendations(
  environmentId: string
): Promise<RecommendationsResponse> {
  const [rules, env] = await Promise.all([
    loadRules(),
    loadEnvironment(environmentId),
  ]);

  const envSourceMap = new Map<string, DataSourceStatus>(
    env.dataSources.map((eds) => [
      eds.dataSourceId,
      eds.status as DataSourceStatus,
    ])
  );

  const results: RecommendationDTO[] = [];

  for (const rule of rules) {
    const { score, status, justification } = scoreRule(rule, env);

    // Upsert recommendation row
    await prisma.recommendation.upsert({
      where: { environmentId_ruleId: { environmentId, ruleId: rule.id } },
      update: { score, status, justification },
      create: { environmentId, ruleId: rule.id, score, status, justification },
    });

    results.push({
      ruleId: rule.id,
      ruleName: rule.name,
      description: rule.description,
      score,
      status,
      justification,
      tacticId: rule.tacticId,
      tactic: rule.tactic,
      techniqueId: rule.techniqueId,
      technique: rule.technique,
      complexity: rule.complexity,
      value: rule.value,
      requiredSources: rule.requiredSources.map((rs) => ({
        id: rs.dataSource.id,
        name: rs.dataSource.name,
        description: rs.dataSource.description,
        category: rs.dataSource.category,
        userStatus: (envSourceMap.get(rs.dataSourceId) ?? "unavailable") as DataSourceStatus,
      })),
      optionalSources: rule.optionalSources.map((os) => ({
        id: os.dataSource.id,
        name: os.dataSource.name,
        description: os.dataSource.description,
        category: os.dataSource.category,
        userStatus: (envSourceMap.get(os.dataSourceId) ?? "unavailable") as DataSourceStatus,
      })),
    });
  }

  // Sort each bucket by score descending
  const sort = (arr: RecommendationDTO[]) =>
    [...arr].sort((a, b) => b.score - a.score);

  return {
    environmentId,
    highly_recommended: sort(results.filter((r) => r.status === "highly_recommended")),
    partially_recommended: sort(results.filter((r) => r.status === "partially_recommended")),
    not_recommended: sort(results.filter((r) => r.status === "not_recommended")),
    generatedAt: new Date().toISOString(),
  };
}
