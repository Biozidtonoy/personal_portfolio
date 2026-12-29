import type { JournalArticle } from "../../types/article";

export const minisocArticle: JournalArticle = {
  slug: "minisoc-lightweight-siem-fastapi-react",
  aliases: ["minisoc-siem"],
  title: "MiniSOC: Building a Lightweight SIEM Platform with FastAPI and React",
  subtitle:
    "Designing an end-to-end telemetry pipeline for endpoint enrollment, Windows event normalization, rule-based alerting, and analyst triage.",
  status: "published",
  scopeLabel: "Hands-On Project Build",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-20",
  category: "SIEM Engineering",
  tags: ["MiniSOC", "FastAPI", "React", "PostgreSQL", "Windows Event Logs", "RBAC"],
  readingTime: "7 min read",
  shortDescription:
    "How I designed and implemented MiniSOC—a lightweight SIEM platform with endpoint heartbeat monitoring, event normalization, rule-based alerts, and RBAC.",

  introduction: [
    "Commercial SIEM platforms abstract away much of the ingestion, normalization, and detection pipeline. To understand how endpoint telemetry becomes an actionable alert in a SOC queue, I built MiniSOC / MiniSIEM using FastAPI, React, and PostgreSQL.",
    "The goal was not to replace enterprise tooling, but to implement the core building blocks of a security monitoring platform: host enrollment, heartbeat tracking, structured Windows event ingestion, rule evaluation, threat-hunting search, and role-based access control.",
  ],

  problemStatement:
    "Security analysts rely on centralized visibility across endpoints, yet learning how raw Windows events are normalized, stored, queried, and turned into alerts is difficult without building or inspecting the underlying pipeline directly.",

  objectives: [
    "Support endpoint enrollment and periodic heartbeat monitoring to track active hosts.",
    "Ingest and normalize Windows event logs into a consistent PostgreSQL schema.",
    "Generate rule-based alerts and provide an analyst alert management workflow.",
    "Enable threat-hunting event filtering, dashboard analytics, and reporting.",
    "Protect analyst and admin operations with JWT authentication, RBAC, and audit logging.",
  ],

  toolsAndEnvironment: [
    "FastAPI & Python (REST API, ingestion endpoints, rule engine)",
    "React & TypeScript (SOC dashboard, alert triage, threat-hunting views)",
    "PostgreSQL (normalized event storage, alerts, users, and audit logs)",
    "JWT & Role-Based Access Control (RBAC)",
  ],

  steps: [
    {
      id: "endpoint-enrollment",
      heading: "1. Endpoint Enrollment and Heartbeat Monitoring",
      body: [
        "Every monitored host registers with the backend to receive an endpoint identity. Periodic heartbeat requests update the host's last-seen timestamp so analysts can distinguish active endpoints from offline or stale agents.",
      ],
      callout: {
        type: "note",
        text: "Heartbeat tracking ensures silent endpoints are surfaced operationally rather than mistaken for clean systems.",
      },
    },
    {
      id: "event-ingestion",
      heading: "2. Windows Event Ingestion and Normalization",
      body: [
        "Raw Windows event payloads contain nested fields that vary across channels and event IDs. The FastAPI ingestion layer validates incoming payloads and normalizes key attributes—such as timestamp, host identifier, channel, event ID, severity, and message—before persisting them to PostgreSQL.",
      ],
      codeBlock: {
        title: "Illustrative Normalized Event Schema (JSON)",
        language: "json",
        isIllustrative: true,
        code: `{
  "endpoint_id": "host-lab-01",
  "channel": "Security",
  "event_id": 4625,
  "severity": "medium",
  "timestamp": "2026-12-18T10:15:00Z",
  "summary": "Account failed to log on"
}`,
      },
    },
    {
      id: "rule-alerting",
      heading: "3. Rule-Based Alert Generation and Triage",
      body: [
        "Normalized events are evaluated against detection rules. When matching conditions are met, MiniSOC creates an alert record linked to the underlying event context so analysts can filter, review, and update alert status.",
      ],
    },
    {
      id: "security-controls",
      heading: "4. Threat Hunting, RBAC, and Audit Logging",
      body: [
        "The React frontend provides event filtering and dashboard analytics for threat-hunting queries and reporting. All API actions are gated by JWT authentication and Role-Based Access Control (RBAC), with sensitive actions recorded in an audit log.",
      ],
    },
  ],

  diagrams: [
    {
      title: "MiniSOC Telemetry & Triage Flow",
      caption: "Conceptual flow from endpoint enrollment and Windows event ingestion to analyst triage.",
      asciiDiagram:
        "[Endpoint Host] --(Heartbeat + Windows Events)--> [FastAPI Ingestion & Normalizer] --> [PostgreSQL] --> [Rule Engine / Alerts] --> [React SOC Dashboard]",
    },
  ],

  findingsAndAnalysis: [
    "Separating raw event ingestion from normalized schema storage makes threat-hunting queries predictable and fast.",
    "Implementing RBAC and audit logging early reinforces that a SIEM itself is a high-value system requiring strict access accountability.",
  ],

  lessonsLearned: [
    "Consistent event normalization is the foundation of reliable detection rules; inconsistent field names quickly break downstream filtering.",
    "Combining backend API engineering with SOC workflow design clarified how analyst UX directly impacts triage speed.",
  ],

  references: [
    {
      label: "MiniSOC / MiniSIEM Case Study",
      url: "/projects/minisoc-minisiem",
      note: "Internal portfolio project overview",
    },
    {
      label: "FastAPI Documentation",
      url: "https://fastapi.tiangolo.com/",
    },
  ],
};
