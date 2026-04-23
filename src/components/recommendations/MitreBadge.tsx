import { Badge } from "@/components/ui/Badge";

type BadgeColor = "indigo" | "purple" | "blue" | "orange" | "rose" | "amber" | "teal" | "red" | "gray";

const TACTIC_COLORS: Record<string, BadgeColor> = {
  TA0001: "indigo",  // Initial Access
  TA0002: "purple",  // Execution
  TA0003: "blue",    // Persistence
  TA0004: "orange",  // Privilege Escalation
  TA0005: "gray",    // Defense Evasion
  TA0006: "rose",    // Credential Access
  TA0007: "gray",    // Discovery
  TA0008: "amber",   // Lateral Movement
  TA0009: "gray",    // Collection
  TA0010: "teal",    // Exfiltration
  TA0011: "gray",    // Command and Control
  TA0040: "red",     // Impact
};

interface MitreBadgeProps {
  tacticId: string;
  tactic: string;
  techniqueId: string;
  technique: string;
}

export function MitreBadge({ tacticId, tactic, techniqueId, technique }: MitreBadgeProps) {
  const color = TACTIC_COLORS[tacticId] ?? "gray";
  return (
    <div className="flex flex-wrap gap-1.5">
      <Badge color={color}>
        {tacticId} · {tactic}
      </Badge>
      <Badge color="gray">
        {techniqueId} · {technique}
      </Badge>
    </div>
  );
}
