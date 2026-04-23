export const SIEM_OPTIONS = [
  { value: "splunk", label: "Splunk" },
  { value: "sentinel", label: "Microsoft Sentinel" },
  { value: "elastic", label: "Elastic SIEM" },
  { value: "qradar", label: "IBM QRadar" },
  { value: "chronicle", label: "Google Chronicle" },
  { value: "sumo_logic", label: "Sumo Logic" },
  { value: "other", label: "Other" },
] as const;

export const DEPLOY_MODEL_OPTIONS = [
  { value: "cloud", label: "Cloud" },
  { value: "on_prem", label: "On-Premises" },
  { value: "hybrid", label: "Hybrid" },
] as const;

export const PLATFORM_OPTIONS = [
  { value: "windows", label: "Windows" },
  { value: "linux", label: "Linux" },
  { value: "macos", label: "macOS" },
  { value: "m365", label: "Microsoft 365" },
  { value: "azure", label: "Azure" },
  { value: "aws", label: "AWS" },
  { value: "gcp", label: "GCP" },
] as const;

export const TOOL_CATEGORIES = [
  { value: "edr", label: "EDR / Endpoint Detection" },
  { value: "firewall", label: "Firewall / NGFW" },
  { value: "iam", label: "IAM / Identity Provider" },
  { value: "email_security", label: "Email Security Gateway" },
  { value: "proxy", label: "Proxy / Web Gateway" },
  { value: "cloud_security", label: "Cloud Security (CSPM/CWPP)" },
] as const;

export const RISK_PRIORITIES = [
  {
    value: "credential_theft",
    label: "Credential Theft",
    description: "Account compromise, password attacks, token theft",
  },
  {
    value: "phishing",
    label: "Phishing",
    description: "Email-based attacks, malicious links, spearphishing",
  },
  {
    value: "lateral_movement",
    label: "Lateral Movement",
    description: "SMB, pass-the-hash, remote services abuse",
  },
  {
    value: "exfiltration",
    label: "Data Exfiltration",
    description: "Data theft via DNS, web, cloud storage",
  },
  {
    value: "privilege_escalation",
    label: "Privilege Escalation",
    description: "Token abuse, admin account creation, sudo abuse",
  },
  {
    value: "ransomware",
    label: "Ransomware",
    description: "File encryption, backup deletion, mass file changes",
  },
  {
    value: "insider_threat",
    label: "Insider Threat",
    description: "Unusual admin actions, off-hours access, bulk downloads",
  },
] as const;
