import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding data sources...");

  // ─── Data Sources ──────────────────────────────────────────────────────────
  const dsSources = await Promise.all([
    prisma.dataSource.upsert({
      where: { name: "Windows Security Events" },
      update: {},
      create: {
        id: "ds_windows_security",
        name: "Windows Security Events",
        description:
          "Windows Event Log channel covering authentication, account management, and policy changes (Event IDs 4624, 4625, 4648, 4720, etc.)",
        category: "endpoint",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Sysmon" },
      update: {},
      create: {
        id: "ds_sysmon",
        name: "Sysmon",
        description:
          "System Monitor events covering process creation, network connections, file operations, and registry changes",
        category: "endpoint",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "PowerShell Logs" },
      update: {},
      create: {
        id: "ds_powershell",
        name: "PowerShell Logs",
        description:
          "PowerShell script block and module logging capturing executed code and commands",
        category: "endpoint",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "EDR Telemetry" },
      update: {},
      create: {
        id: "ds_edr",
        name: "EDR Telemetry",
        description:
          "Endpoint Detection & Response telemetry (CrowdStrike, SentinelOne, Microsoft Defender, etc.) covering process, file, and network events",
        category: "endpoint",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "DNS Logs" },
      update: {},
      create: {
        id: "ds_dns",
        name: "DNS Logs",
        description:
          "DNS query and response logs from resolvers or DNS security solutions",
        category: "network",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Proxy / Web Logs" },
      update: {},
      create: {
        id: "ds_proxy",
        name: "Proxy / Web Logs",
        description:
          "HTTP/HTTPS traffic logs from web proxies or secure web gateways",
        category: "network",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Network Flow Logs" },
      update: {},
      create: {
        id: "ds_network_flow",
        name: "Network Flow Logs",
        description:
          "NetFlow, IPFIX, or sFlow records capturing network connections between hosts",
        category: "network",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Firewall Logs" },
      update: {},
      create: {
        id: "ds_firewall",
        name: "Firewall Logs",
        description:
          "Allow/deny decisions and connection logs from perimeter or internal firewalls",
        category: "network",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "DHCP Logs" },
      update: {},
      create: {
        id: "ds_dhcp",
        name: "DHCP Logs",
        description:
          "DHCP lease assignments mapping IP addresses to MAC addresses and hostnames",
        category: "network",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Email Security Logs" },
      update: {},
      create: {
        id: "ds_email",
        name: "Email Security Logs",
        description:
          "Email gateway logs covering message metadata, attachment analysis, and link scanning",
        category: "email",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "AWS CloudTrail" },
      update: {},
      create: {
        id: "ds_aws_cloudtrail",
        name: "AWS CloudTrail",
        description:
          "AWS API call logs covering IAM changes, S3 access, EC2 actions, and CloudFormation events",
        category: "cloud",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Azure AD Audit Logs" },
      update: {},
      create: {
        id: "ds_azure_ad",
        name: "Azure AD Audit Logs",
        description:
          "Azure Active Directory sign-in and audit events covering authentication, MFA, and directory changes",
        category: "cloud",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "GCP Audit Logs" },
      update: {},
      create: {
        id: "ds_gcp_audit",
        name: "GCP Audit Logs",
        description:
          "Google Cloud Platform admin activity and data access audit logs",
        category: "cloud",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "Identity / AD Logs" },
      update: {},
      create: {
        id: "ds_identity_ad",
        name: "Identity / AD Logs",
        description:
          "On-premises Active Directory logs covering Kerberos, LDAP queries, and group policy events",
        category: "identity",
      },
    }),
    prisma.dataSource.upsert({
      where: { name: "VPN Logs" },
      update: {},
      create: {
        id: "ds_vpn",
        name: "VPN Logs",
        description:
          "VPN gateway authentication and session logs covering remote access connections",
        category: "auth",
      },
    }),
  ]);

  console.log(`Seeded ${dsSources.length} data sources.`);
  console.log("Seeding rules...");

  // ─── Rules ────────────────────────────────────────────────────────────────
  type RuleInput = {
    id: string;
    name: string;
    description: string;
    tactic: string;
    tacticId: string;
    technique: string;
    techniqueId: string;
    platforms: string;
    riskTags: string;
    complexity: number;
    value: number;
    // required: array of groups; each group is an array of dataSourceIds (OR within group, AND between groups)
    required: string[][];
    optional: string[];
  };

  const rules: RuleInput[] = [
    {
      id: "rule_brute_force",
      name: "Brute Force Detection",
      description:
        "Detects repeated authentication failures indicative of password brute-force attacks against local or cloud accounts.",
      tactic: "Credential Access",
      tacticId: "TA0006",
      technique: "Brute Force",
      techniqueId: "T1110",
      platforms: "windows,linux,azure,aws,gcp",
      riskTags: "credential_theft",
      complexity: 2,
      value: 5,
      required: [["ds_windows_security", "ds_azure_ad"]],
      optional: ["ds_identity_ad", "ds_vpn"],
    },
    {
      id: "rule_password_spray",
      name: "Password Spray Detection",
      description:
        "Detects distributed login attempts across many accounts using a single common password to evade lockout policies.",
      tactic: "Credential Access",
      tacticId: "TA0006",
      technique: "Password Spraying",
      techniqueId: "T1110.003",
      platforms: "windows,azure",
      riskTags: "credential_theft",
      complexity: 3,
      value: 5,
      required: [["ds_windows_security", "ds_azure_ad"]],
      optional: ["ds_identity_ad"],
    },
    {
      id: "rule_pass_the_hash",
      name: "Pass-the-Hash",
      description:
        "Detects lateral movement using stolen NTLM credential hashes to authenticate without the plaintext password.",
      tactic: "Lateral Movement",
      tacticId: "TA0008",
      technique: "Pass the Hash",
      techniqueId: "T1550.002",
      platforms: "windows",
      riskTags: "lateral_movement,credential_theft",
      complexity: 3,
      value: 5,
      required: [["ds_sysmon"], ["ds_windows_security"]],
      optional: ["ds_edr"],
    },
    {
      id: "rule_kerberoasting",
      name: "Kerberoasting",
      description:
        "Detects Kerberos TGS requests for service accounts that may be targeted to extract and crack service ticket hashes offline.",
      tactic: "Credential Access",
      tacticId: "TA0006",
      technique: "Kerberoasting",
      techniqueId: "T1558.003",
      platforms: "windows",
      riskTags: "credential_theft,privilege_escalation",
      complexity: 3,
      value: 4,
      required: [["ds_windows_security"]],
      optional: ["ds_identity_ad"],
    },
    {
      id: "rule_lsass_dump",
      name: "LSASS Memory Dump",
      description:
        "Detects attempts to access or dump LSASS process memory to extract plaintext credentials or hashes.",
      tactic: "Credential Access",
      tacticId: "TA0006",
      technique: "LSASS Memory",
      techniqueId: "T1003.001",
      platforms: "windows",
      riskTags: "credential_theft",
      complexity: 3,
      value: 5,
      required: [["ds_sysmon", "ds_edr"]],
      optional: ["ds_windows_security"],
    },
    {
      id: "rule_malicious_email_attachment",
      name: "Malicious Email Attachment",
      description:
        "Detects delivery of potentially malicious email attachments based on file type, sandbox analysis, or threat intelligence signals.",
      tactic: "Initial Access",
      tacticId: "TA0001",
      technique: "Spearphishing Attachment",
      techniqueId: "T1566.001",
      platforms: "windows,linux,macos",
      riskTags: "phishing",
      complexity: 2,
      value: 5,
      required: [["ds_email"]],
      optional: ["ds_edr", "ds_proxy"],
    },
    {
      id: "rule_powershell_encoded",
      name: "PowerShell Encoded Command",
      description:
        "Detects PowerShell invocations using Base64-encoded commands, a common obfuscation technique used by attackers.",
      tactic: "Execution",
      tacticId: "TA0002",
      technique: "PowerShell",
      techniqueId: "T1059.001",
      platforms: "windows",
      riskTags: "lateral_movement,privilege_escalation",
      complexity: 2,
      value: 4,
      required: [["ds_powershell"]],
      optional: ["ds_sysmon", "ds_edr"],
    },
    {
      id: "rule_lateral_movement_smb",
      name: "Lateral Movement via SMB",
      description:
        "Detects suspicious SMB connections and remote service execution patterns consistent with lateral movement techniques.",
      tactic: "Lateral Movement",
      tacticId: "TA0008",
      technique: "SMB/Windows Admin Shares",
      techniqueId: "T1021.002",
      platforms: "windows",
      riskTags: "lateral_movement",
      complexity: 3,
      value: 4,
      required: [["ds_windows_security"], ["ds_network_flow"]],
      optional: ["ds_firewall"],
    },
    {
      id: "rule_new_admin_account",
      name: "New Admin Account Created",
      description:
        "Detects creation of new privileged accounts or addition of accounts to administrative groups, which may indicate persistence or privilege escalation.",
      tactic: "Persistence",
      tacticId: "TA0003",
      technique: "Create Account",
      techniqueId: "T1136.001",
      platforms: "windows,azure,aws,gcp",
      riskTags: "privilege_escalation,insider_threat",
      complexity: 1,
      value: 4,
      required: [["ds_windows_security", "ds_azure_ad"]],
      optional: ["ds_identity_ad"],
    },
    {
      id: "rule_cloud_role_assignment",
      name: "Suspicious Cloud Role Assignment",
      description:
        "Detects assignment of highly privileged roles or policies to users or service principals in cloud environments.",
      tactic: "Privilege Escalation",
      tacticId: "TA0004",
      technique: "Valid Accounts: Cloud Accounts",
      techniqueId: "T1078.004",
      platforms: "azure,aws,gcp",
      riskTags: "privilege_escalation,insider_threat",
      complexity: 2,
      value: 5,
      required: [["ds_aws_cloudtrail", "ds_azure_ad", "ds_gcp_audit"]],
      optional: [],
    },
    {
      id: "rule_dns_exfiltration",
      name: "Data Exfiltration via DNS",
      description:
        "Detects high-volume or unusual DNS queries that may indicate data exfiltration tunneled through the DNS protocol.",
      tactic: "Exfiltration",
      tacticId: "TA0010",
      technique: "Exfiltration Over Alternative Protocol: DNS",
      techniqueId: "T1048.003",
      platforms: "windows,linux,macos",
      riskTags: "exfiltration",
      complexity: 4,
      value: 4,
      required: [["ds_dns"]],
      optional: ["ds_network_flow", "ds_proxy"],
    },
    {
      id: "rule_ransomware_file_change",
      name: "Ransomware File Extension Change",
      description:
        "Detects mass file rename or extension change events consistent with ransomware encryption activity.",
      tactic: "Impact",
      tacticId: "TA0040",
      technique: "Data Encrypted for Impact",
      techniqueId: "T1486",
      platforms: "windows,linux,macos",
      riskTags: "ransomware",
      complexity: 3,
      value: 5,
      required: [["ds_edr", "ds_sysmon"]],
      optional: ["ds_windows_security"],
    },
    {
      id: "rule_phishing_link_click",
      name: "Phishing Link Click",
      description:
        "Detects when a user clicks a known phishing or suspicious URL delivered via email, correlating email and web proxy events.",
      tactic: "Initial Access",
      tacticId: "TA0001",
      technique: "Spearphishing Link",
      techniqueId: "T1566.002",
      platforms: "windows,linux,macos",
      riskTags: "phishing",
      complexity: 3,
      value: 4,
      required: [["ds_proxy"], ["ds_email"]],
      optional: ["ds_edr"],
    },
    {
      id: "rule_vpn_anomalous_login",
      name: "VPN Login from Anomalous Location",
      description:
        "Detects VPN authentication events from geolocation, ASN, or time patterns that deviate from baseline user behavior.",
      tactic: "Initial Access",
      tacticId: "TA0001",
      technique: "External Remote Services",
      techniqueId: "T1133",
      platforms: "windows,linux,azure",
      riskTags: "credential_theft,insider_threat",
      complexity: 3,
      value: 4,
      required: [["ds_vpn"]],
      optional: ["ds_identity_ad", "ds_azure_ad"],
    },
    {
      id: "rule_privilege_escalation_token",
      name: "Privilege Escalation via Token",
      description:
        "Detects token impersonation or manipulation techniques used to escalate privileges within a Windows session.",
      tactic: "Privilege Escalation",
      tacticId: "TA0004",
      technique: "Access Token Manipulation",
      techniqueId: "T1134",
      platforms: "windows",
      riskTags: "privilege_escalation",
      complexity: 4,
      value: 4,
      required: [["ds_sysmon"], ["ds_windows_security"]],
      optional: ["ds_edr", "ds_identity_ad"],
    },
  ];

  for (const rule of rules) {
    await prisma.rule.upsert({
      where: { name: rule.name },
      update: {},
      create: {
        id: rule.id,
        name: rule.name,
        description: rule.description,
        tactic: rule.tactic,
        tacticId: rule.tacticId,
        technique: rule.technique,
        techniqueId: rule.techniqueId,
        platforms: rule.platforms,
        riskTags: rule.riskTags,
        complexity: rule.complexity,
        value: rule.value,
      },
    });

    // Create required source junction rows
    for (let groupIndex = 0; groupIndex < rule.required.length; groupIndex++) {
      const group = rule.required[groupIndex];
      for (const dsId of group) {
        await prisma.ruleRequiredSource.upsert({
          where: { ruleId_dataSourceId: { ruleId: rule.id, dataSourceId: dsId } },
          update: { groupIndex },
          create: { ruleId: rule.id, dataSourceId: dsId, groupIndex },
        });
      }
    }

    // Create optional source junction rows
    for (const dsId of rule.optional) {
      await prisma.ruleOptionalSource.upsert({
        where: { ruleId_dataSourceId: { ruleId: rule.id, dataSourceId: dsId } },
        update: {},
        create: { ruleId: rule.id, dataSourceId: dsId },
      });
    }
  }

  console.log(`Seeded ${rules.length} rules.`);
  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
