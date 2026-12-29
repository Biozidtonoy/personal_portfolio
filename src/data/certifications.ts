export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: "In Progress" | "Learning Focus" | "Earned";
  date?: string;
  description: string;
  isPlaceholder?: boolean;
}

export const certificationItems: CertificationItem[] = [
  {
    id: "learning-soc-siem",
    title: "SOC Operations & SIEM Engineering",
    issuer: "Self-Directed Labs & Practical Study",
    status: "Learning Focus",
    description:
      "Building practical detection and log-collection workflows using Wazuh SIEM, Windows Event Logs, and structured incident analysis.",
  },
  {
    id: "learning-threat-hunting",
    title: "Threat Hunting & MITRE ATT&CK Mapping",
    issuer: "Continuous Security Study",
    status: "Learning Focus",
    description:
      "Studying adversary tactics, techniques, and endpoint telemetry correlation across Windows Server, Active Directory, and CrowdStrike EDR.",
  },
  {
    id: "cert-placeholder",
    title: "[Upcoming Certification Slot]",
    issuer: "[Issuing Body — e.g., CompTIA / Blue Team Labs / ISC2]",
    status: "In Progress",
    date: "[Target Date]",
    isPlaceholder: true,
    description:
      "Structured slot reserved for verified industry certifications as they are earned. No unverified credentials are listed.",
  },
];
