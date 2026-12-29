import type { JournalArticle } from "../../types/article";

export const siemFundamentalsDraft: JournalArticle = {
  slug: "understanding-siem-architecture-log-collection",
  aliases: ["understanding-siem"],
  title: "Understanding SIEM: Architecture, Log Collection, and Alert Analysis",
  subtitle:
    "Draft outline covering how logs move from endpoints to correlation rules and SOC analyst queues.",
  status: "draft",
  scopeLabel: "Draft — Conceptual Study",
  publishedAt: "2026-12-01",
  category: "Security Fundamentals",
  tags: ["SIEM", "Log Collection", "SOC Operations", "Draft"],
  readingTime: "Draft outline",
  shortDescription:
    "Draft article outline exploring SIEM architecture, log normalization, correlation rules, and alert triage fundamentals.",

  introduction: [
    "Draft placeholder: This article will synthesize core SIEM concepts—log sources, collection agents, parsing/normalization, indexing, and rule-based alerting—from my hands-on work with MiniSOC and Wazuh.",
  ],

  problemStatement:
    "[Draft] Why centralized log collection and correlation are essential for detecting multi-stage activity across endpoints and networks.",

  objectives: [
    "[Draft] Explain the core stages of a SIEM pipeline (Collection → Normalization → Detection → Triage).",
    "[Draft] Contrast push/agent forwarding with pull-based log retrieval.",
    "[Draft] Outline practical alert triage steps for junior SOC analysts.",
  ],

  toolsAndEnvironment: [
    "SIEM Concepts (Wazuh, MiniSOC)",
    "Windows Event Logs & Linux Syslog",
  ],

  steps: [
    {
      id: "draft-outline",
      heading: "Planned Sections (Draft)",
      body: [
        "1. Log Sources & Telemetry Types (Endpoint, Identity, Network).",
        "2. Parsing, Normalization, and Schema Consistency.",
        "3. Detection Rules, Thresholds, and False-Positive Tuning.",
        "4. Analyst Alert Triage Workflow.",
      ],
    },
  ],

  findingsAndAnalysis: [
    "[Draft] Final takeaways will be added once the full article is written and reviewed.",
  ],

  lessonsLearned: [
    "[Draft] Lessons learned section pending completion.",
  ],

  references: [
    {
      label: "MITRE ATT&CK Framework",
      url: "https://attack.mitre.org/",
    },
  ],
};
