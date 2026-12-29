import type { JournalArticle } from "../../types/article";

export const edrCrowdstrikeDraft: JournalArticle = {
  slug: "understanding-edr-crowdstrike-falcon-monitoring",
  aliases: ["understanding-edr-crowdstrike"],
  title: "Understanding EDR and How CrowdStrike Falcon Supports Endpoint Monitoring",
  subtitle:
    "Draft outline on endpoint telemetry, process tree visibility, and how EDR complements SIEM monitoring in a SOC.",
  status: "draft",
  scopeLabel: "Draft — Conceptual & Monitoring Notes",
  publishedAt: "2026-11-25",
  category: "Endpoint Security",
  tags: ["EDR", "CrowdStrike Falcon", "Endpoint Security", "Draft"],
  readingTime: "Draft outline",
  shortDescription:
    "Draft article outline examining Endpoint Detection & Response (EDR) concepts and how CrowdStrike Falcon supports host-level visibility.",

  introduction: [
    "Draft placeholder: This article will document the role of Endpoint Detection and Response (EDR) in modern SOC operations and how CrowdStrike Falcon supports endpoint monitoring alongside SIEM log analysis.",
  ],

  problemStatement:
    "[Draft] Why traditional signature-based antivirus is insufficient against living-off-the-land and behavioral threats, and how continuous endpoint telemetry closes that gap.",

  objectives: [
    "[Draft] Explain core EDR capabilities (process telemetry, behavioral detections, host isolation).",
    "[Draft] Describe how analysts review endpoint detections in CrowdStrike Falcon without exposing sensitive operational details.",
    "[Draft] Show how EDR telemetry complements centralized SIEM logs.",
  ],

  toolsAndEnvironment: [
    "CrowdStrike Falcon EDR (Monitoring Concepts)",
    "Windows Endpoint Telemetry",
  ],

  steps: [
    {
      id: "draft-outline",
      heading: "Planned Sections (Draft)",
      body: [
        "1. What EDR Collects (Process Trees, Command Lines, Network & File Events).",
        "2. Behavioral Detections vs. Static Signatures.",
        "3. Correlating EDR Detections with Windows Event Logs.",
      ],
    },
  ],

  findingsAndAnalysis: [
    "[Draft] Analysis pending full writeup—no fabricated detections or telemetry will be included.",
  ],

  lessonsLearned: [
    "[Draft] Lessons learned section pending completion.",
  ],

  references: [
    {
      label: "CrowdStrike — What is EDR?",
      url: "https://www.crowdstrike.com/en-us/cybersecurity-101/endpoint-security/endpoint-detection-and-response-edr/",
    },
  ],
};
