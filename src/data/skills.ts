export type SkillProficiency = "hands-on" | "learning";

export interface SkillItem {
  name: string;
  level: SkillProficiency;
}

export interface SkillGroup {
  title: string;
  summary: string;
  skills: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "SOC & Security Operations",
    summary: "Alert triage, security monitoring workflows, and incident investigation.",
    skills: [
      { name: "SOC Operations", level: "hands-on" },
      { name: "Security Monitoring", level: "hands-on" },
      { name: "Security Incident Investigation", level: "hands-on" },
      { name: "Alert Triage", level: "learning" },
    ],
  },
  {
    title: "SIEM & Log Management",
    summary: "Centralized log collection, correlation, and event analysis.",
    skills: [
      { name: "SIEM Monitoring", level: "hands-on" },
      { name: "Wazuh", level: "hands-on" },
      { name: "Log Collection & Analysis", level: "hands-on" },
      { name: "Windows Event Log Analysis", level: "hands-on" },
    ],
  },
  {
    title: "Endpoint Detection & Response",
    summary: "Endpoint visibility, telemetry review, and host-level protection.",
    skills: [
      { name: "CrowdStrike EDR Monitoring", level: "hands-on" },
      { name: "Endpoint Security", level: "hands-on" },
      { name: "Host Telemetry Review", level: "learning" },
    ],
  },
  {
    title: "Threat Hunting & Analysis",
    summary: "Adversary behavior mapping and hypothesis-driven investigation.",
    skills: [
      { name: "Threat Hunting", level: "learning" },
      { name: "MITRE ATT&CK", level: "learning" },
      { name: "Threat Analysis", level: "hands-on" },
    ],
  },
  {
    title: "Windows & Active Directory",
    summary: "Enterprise identity, Windows Server administration, and authentication logs.",
    skills: [
      { name: "Windows Server", level: "learning" },
      { name: "Active Directory", level: "learning" },
      { name: "Security Event IDs", level: "hands-on" },
    ],
  },
  {
    title: "Linux & Networking",
    summary: "Command-line operations, system logs, and network fundamentals.",
    skills: [
      { name: "Linux", level: "hands-on" },
      { name: "Networking Fundamentals", level: "hands-on" },
      { name: "Cisco Packet Tracer", level: "hands-on" },
    ],
  },
];
