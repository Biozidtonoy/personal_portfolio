import type { ExperienceItem } from "../types/experience";

export const experienceItems: ExperienceItem[] = [
  {
    id: "soc-experience-placeholder",
    role: "Information Security Engineer",
    company: "NHQ Distributions Pvt Ltd",
    logoUrl: "/company-nhq.png",
    period: "[Oct 2026 — Present]",
    location: "[On-Site]",
    isPlaceholder: true,
    summary:
      "SOC operations, security monitoring, and incident investigation experience. Replace with verified employer details, dates, and outcomes.",
    responsibilities: [
      "Monitor security alerts and triage potential incidents across SIEM and EDR consoles.",
      "Analyze Windows Event Logs and endpoint telemetry to investigate suspicious activity.",
      "Escalate confirmed security findings and document investigation timelines.",
    ],
    tools: [
      "Wazuh",
      "CrowdStrike EDR",
      "Windows Event Logs",
      "SIEM",
      "MITRE ATT&CK",
    ],
  },
];
