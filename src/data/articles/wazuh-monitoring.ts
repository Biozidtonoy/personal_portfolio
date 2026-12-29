import type { JournalArticle } from "../../types/article";

export const wazuhMonitoringArticle: JournalArticle = {
  slug: "wazuh-siem-monitoring-windows-security-events",
  aliases: ["wazuh-monitoring"],
  title: "Wazuh SIEM: Monitoring Windows Security Events and Investigating Alerts",
  subtitle:
    "Practicing SOC alert triage, authentication failure analysis, rule-level interpretation, and MITRE ATT&CK mapping in the Wazuh dashboard.",
  status: "published",
  scopeLabel: "Dashboard Monitoring & Analysis",
  publishedAt: "2026-12-06",
  category: "SOC Operations",
  tags: ["Wazuh", "SIEM", "Windows Security", "MITRE ATT&CK", "Alert Triage"],
  readingTime: "5 min read",
  shortDescription:
    "Practical notes from monitoring Windows endpoint security events in Wazuh—focusing on alert triage, rule levels, and MITRE ATT&CK context.",

  introduction: [
    "Wazuh is widely used for unified SIEM and XDR visibility. My exposure to Wazuh focused on understanding its architecture and actively using the Wazuh dashboard to monitor Windows endpoint security events, analyze authentication failures, and investigate alerts.",
    "To be accurate about scope: this work centered on SOC dashboard monitoring, event inspection, and threat-hunting analysis rather than Wazuh server or cluster infrastructure administration.",
  ],

  problemStatement:
    "When reviewing a live SIEM dashboard, analysts face high volumes of routine endpoint events. The challenge is using rule severity levels, structured event fields, and MITRE ATT&CK mappings to isolate activity that warrants deeper investigation.",

  objectives: [
    "Understand the roles of Wazuh components (Agent, Manager, Indexer, Dashboard).",
    "Monitor Windows endpoint security events and authentication failure trends.",
    "Investigate alerts using rule levels, raw event details, and MITRE ATT&CK mappings.",
  ],

  toolsAndEnvironment: [
    "Wazuh Dashboard (alert triage and event inspection)",
    "Windows Endpoint Security Telemetry",
    "MITRE ATT&CK Framework mappings within Wazuh",
  ],

  steps: [
    {
      id: "wazuh-architecture",
      heading: "1. Understanding Wazuh Architecture",
      body: [
        "At a high level, the Wazuh Agent collects endpoint logs and telemetry, forwards them to the Wazuh Manager for decoding and rule evaluation, indexes alerts in the Wazuh Indexer, and surfaces them in the Wazuh Dashboard for analyst review.",
      ],
    },
    {
      id: "auth-failures",
      heading: "2. Monitoring Authentication Failures and Endpoint Events",
      body: [
        "Filtering Windows security events for authentication failures helps surface repeated invalid login attempts, unusual logon types, or unexpected target accounts. Reviewing timestamps and source context helps separate user typos from potential brute-force patterns.",
      ],
    },
    {
      id: "mitre-triage",
      heading: "3. Investigating Alerts with Rule Levels and MITRE ATT&CK",
      body: [
        "Each Wazuh alert includes a rule ID, severity level, decoded fields, and often a MITRE ATT&CK tactic/technique reference. Pivoting from the alert summary to the full event payload confirms whether the underlying Windows activity matches expected behavior or requires escalation.",
      ],
      callout: {
        type: "tip",
        text: "Always validate the raw event payload alongside the rule description—rule severity alone is a starting signal, not a final verdict.",
      },
    },
  ],

  findingsAndAnalysis: [
    "Combining rule levels with MITRE ATT&CK technique tags speeds up initial triage by immediately framing what adversary behavior a rule is designed to detect.",
    "Clear separation between monitoring/analysis and infrastructure administration helps define focused SOC analyst workflows.",
  ],

  lessonsLearned: [
    "Consistent context (host, user, source, timestamp, and event ID) is essential before closing or escalating an alert.",
    "Learning how decoders and rules map Windows Event IDs to MITRE ATT&CK builds stronger threat-hunting intuition.",
  ],

  references: [
    {
      label: "Wazuh SIEM Monitoring & Threat Hunting Case Study",
      url: "/projects/wazuh-siem-monitoring",
      note: "Internal portfolio overview",
    },
    {
      label: "Wazuh Documentation",
      url: "https://documentation.wazuh.com/",
    },
  ],
};
