import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    slug: "wazuh-siem-monitoring",
    title: "Wazuh SIEM Monitoring & Threat Hunting",
    category: "SIEM & THREAT HUNTING",
    kind: "security-lab",
    kindLabel: "MONITORED ENVIRONMENT & ANALYSIS",

    shortDescription:
      "Practical SOC monitoring and threat hunting in Wazuh—analyzing Windows endpoint security events, authentication failures, rule levels, and MITRE ATT&CK mappings.",

    description:
      "Hands-on security monitoring and alert investigation using the Wazuh SIEM dashboard. Focused on understanding Wazuh's architecture and components while reviewing Windows endpoint security telemetry, triaging authentication failures, and correlating suspicious events using rule levels and MITRE ATT&CK mappings.",

    scopeNote:
      "Scope distinction: This work focused on Wazuh dashboard monitoring, alert investigation, and threat-hunting analysis rather than Wazuh server or infrastructure administration.",

    problemStatement:
      "Effective SOC analysts must quickly separate routine operational noise from genuine indicators of compromise by interpreting rule severity, raw event fields, and adversary technique mappings.",

    architecture: [
      "Wazuh Agent on Windows endpoints forwarding security telemetry to the Wazuh Manager / Indexer.",
      "Wazuh Dashboard used for alert triage, event inspection, and MITRE ATT&CK technique filtering.",
    ],

    implementation: [
      "Studied Wazuh architecture and core components (agent, manager, indexer, dashboard).",
      "Monitored Windows endpoint security events and reviewed authentication failure patterns.",
      "Investigated alerts using full event details, rule IDs, rule severity levels, and MITRE ATT&CK mappings.",
    ],

    keyFindings: [
      "Practiced distinguishing benign authentication retries from suspicious login failure sequences using event metadata and rule levels.",
      "Mapped observed Windows security events to relevant MITRE ATT&CK tactics and techniques within the Wazuh interface.",
    ],

    technologies: [
      "Wazuh",
      "SIEM Monitoring",
      "Windows Event Logs",
      "MITRE ATT&CK",
      "Threat Hunting",
      "Alert Triage",
    ],

    highlights: [
      "Exposure to Wazuh architecture & core components",
      "Windows endpoint security event monitoring",
      "Authentication failure & suspicious activity analysis",
      "Alert investigation via event details & rule levels",
      "MITRE ATT&CK mapping correlation",
    ],
  },

  {
    slug: "windows-event-log-lab",
    title: "Windows Event Log Collection Lab",
    category: "LOG COLLECTION LAB",
    kind: "security-lab",
    kindLabel: "VIRTUAL LAB ENVIRONMENT",

    shortDescription:
      "Cross-platform lab querying remote Windows Server Event Logs from Ubuntu via WinRM, retrieving XML events and comparing pull-based collection to agent-based forwarding.",

    description:
      "A two-VM security telemetry lab connecting a Windows Server host and an Ubuntu workstation. Built to practice remote Windows Event Log querying from Linux over WinRM, parse structured XML event payloads, filter logs by channel, event type, and time window, and evaluate pull-based collection against SIEM agent forwarding.",

    problemStatement:
      "Understanding how Windows Event Logs are transported and structured under the hood is essential when troubleshooting SIEM ingestion gaps or building lightweight collection scripts in mixed Linux/Windows environments.",

    architecture: [
      "Windows Server VM configured with WinRM listener and Windows Event Log channels (Security, System, Application).",
      "Ubuntu Linux VM acting as the remote collection and analysis host querying Windows Server over WinRM.",
    ],

    implementation: [
      "Configured WinRM-based communication between the Ubuntu host and Windows Server VM.",
      "Retrieved Windows Event Logs remotely in XML format and inspected event schema fields.",
      "Filtered queried events by log channel, event type/ID, and time range.",
      "Evaluated architectural trade-offs between pull-based WinRM querying and push/agent-based SIEM forwarding.",
    ],

    keyFindings: [
      "Pull-based querying via WinRM is useful for ad-hoc collection and targeted checks, whereas agent-based forwarding provides continuous, resilient delivery and centralized buffering at scale.",
    ],

    terminalExample: {
      title: "Conceptual Event Filter Parameters (WinRM / XML)",
      command:
        "# Filter criteria practiced in lab:\n# Channel: Security | System\n# Event Type / Level: Information, Warning, Error, Audit Failure\n# Time Window: XPath TimeCreated[timediff(@SystemTime) <= ...]",
    },

    technologies: [
      "Windows Server",
      "Ubuntu Linux",
      "WinRM",
      "Windows Event Logs",
      "XML",
      "Log Filtering",
    ],

    highlights: [
      "Windows Server + Ubuntu virtual machine lab",
      "Remote Windows Event Log querying from Ubuntu",
      "WinRM communication & XML event retrieval",
      "Filtering by channel, event type & time",
      "Pull-based collection vs SIEM agent forwarding comparison",
    ],
  },

  {
    slug: "easytrip",
    title: "EasyTrip BD",
    category: "FULL STACK",
    kind: "software",
    kindLabel: "SOFTWARE ENGINEERING",

    shortDescription:
      "A full-stack Bangladesh tourism and hotel booking platform connecting travelers with destinations and hotels.",

    description:
      "EasyTrip BD is a full-stack tourism platform designed to help travelers discover destinations and hotels while supporting hotel management and booking workflows. The project focuses on building a scalable architecture with a modern React frontend, FastAPI backend, PostgreSQL database, authentication, and role-based functionality.",

    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "Docker",
    ],

    highlights: [
      "REST API architecture",
      "JWT authentication",
      "Role-based workflows",
      "Hotel and booking management",
      "PostgreSQL database",
      "SQLAlchemy ORM",
      "Alembic migrations",
      "Dockerized development",
    ],

    githubUrl: "https://github.com/Biozidtonoy/easyTrip-BD",
    liveUrl: "https://easytrip-bd-chi.vercel.app/",

    images: [
      "/projects/easytrip-1.png",
      "/projects/easytrip-2.png",
    ],
  },

  {
    slug: "quicknote",
    title: "QuickNote",
    category: "FULL STACK",
    kind: "software",
    kindLabel: "SOFTWARE ENGINEERING",

    shortDescription:
      "A full-stack note management application for securely creating, searching, editing, and managing personal notes.",

    description:
      "QuickNote is a full-stack note management application built with React, TypeScript, FastAPI, and PostgreSQL. Users can register, authenticate securely, create personal notes, search notes instantly, edit and delete notes, and manage their profile information.",

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT",
      "Axios",
      "Vercel",
      "Render",
      "Neon",
    ],

    highlights: [
      "User registration and login",
      "JWT authentication",
      "Protected routes",
      "Create, read, update and delete notes",
      "Instant note search",
      "User-specific notes",
      "Profile image upload",
      "Frontend and backend validation",
      "Vercel frontend deployment",
      "Render backend deployment",
      "Neon PostgreSQL database",
    ],

    githubUrl: "https://github.com/Biozidtonoy/quicknote",
    liveUrl: "https://quicknote-rosy.vercel.app",

    images: [
      "/projects/quicknote-1.png",
      "/projects/quicknote-2.png",
    ],
  },

  {
    slug: "pokemon-memory",
    title: "Pokémon Memory Card Game",
    category: "FRONTEND",
    kind: "software",
    kindLabel: "SOFTWARE ENGINEERING",

    shortDescription:
      "An interactive React memory game where players must select unique Pokémon cards without clicking the same card twice.",

    description:
      "The Pokémon Memory Card Game is an interactive React application created to practice component-based architecture, state management, side effects, API integration, and dynamic rendering. Pokémon data and images are fetched from the PokéAPI, while the cards shuffle after every successful selection to make the game progressively more challenging.",

    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "PokéAPI",
      "useState",
      "useEffect",
    ],

    highlights: [
      "PokéAPI integration",
      "Dynamic Pokémon data",
      "Random card shuffling",
      "Real-time score tracking",
      "Best score tracking",
      "Duplicate card detection",
      "Game reset functionality",
      "Responsive card layout",
      "Interactive hover effects",
    ],

    githubUrl: "https://github.com/Biozidtonoy/memory-card",
    liveUrl: "https://memory-card-six-lac.vercel.app/",

    images: [
      "/projects/pokemon-memory-1.png",
    ],
  },
];
