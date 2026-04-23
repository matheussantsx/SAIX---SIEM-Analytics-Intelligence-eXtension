export type DataSourceStatus = "onboarded" | "available" | "unavailable";

export type RecommendationStatus =
  | "highly_recommended"
  | "partially_recommended"
  | "not_recommended";

export interface OnboardingFormData {
  siem: string;
  deployModel: string;
  platforms: string[];
  tools: Record<string, string>; // category → product name
  dataSources: Record<string, DataSourceStatus>; // dataSourceId → status
  priorities: string[]; // ordered list of priority slugs
}

export interface DataSourceDTO {
  id: string;
  name: string;
  description: string;
  category: string;
}

export interface RecommendationDTO {
  ruleId: string;
  ruleName: string;
  description: string;
  score: number;
  status: RecommendationStatus;
  justification: string;
  tacticId: string;
  tactic: string;
  techniqueId: string;
  technique: string;
  complexity: number;
  value: number;
  requiredSources: Array<DataSourceDTO & { userStatus: DataSourceStatus }>;
  optionalSources: Array<DataSourceDTO & { userStatus: DataSourceStatus }>;
}

export interface RecommendationsResponse {
  environmentId: string;
  highly_recommended: RecommendationDTO[];
  partially_recommended: RecommendationDTO[];
  not_recommended: RecommendationDTO[];
  generatedAt: string;
}

export interface CreateEnvironmentRequest {
  siem: string;
  deployModel: string;
  platforms: string[];
  tools: Array<{ category: string; name: string }>;
  dataSources: Array<{ dataSourceId: string; status: DataSourceStatus }>;
  priorities: Array<{ priority: string; rank: number }>;
}
