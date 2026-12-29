import type { JournalArticle } from "../../types/article";

export const windowsWinrmArticle: JournalArticle = {
  slug: "windows-event-log-remote-querying-ubuntu-winrm",
  aliases: ["windows-winrm-lab"],
  title: "Windows Event Log Collection: Remote Querying from Ubuntu Using WinRM",
  subtitle:
    "Exploring cross-platform telemetry retrieval, XML event filtering, and pull-based vs. agent-based SIEM forwarding.",
  status: "published",
  scopeLabel: "Virtual Lab Documentation",
  publishedAt: "2026-12-12",
  category: "Log Collection",
  tags: ["Windows Server", "Ubuntu", "WinRM", "XML", "Windows Event Logs"],
  readingTime: "6 min read",
  shortDescription:
    "Notes from a Windows Server and Ubuntu VM lab focused on remote WinRM event querying, XML log filtering, and collection architecture trade-offs.",

  introduction: [
    "In mixed enterprise environments, security teams often inspect or collect Windows Event Logs from Linux-based tooling. To understand how remote log retrieval works without a SIEM agent, I built a two-VM lab pairing Windows Server with Ubuntu.",
    "This lab focused on WinRM-based communication, XML event retrieval, and filtering logs by channel, event type, and time window.",
  ],

  problemStatement:
    "When troubleshooting missing telemetry or designing lightweight collection workflows, analysts need to understand how Windows Event Logs are queried remotely and how pull-based collection compares to agent-based forwarding.",

  objectives: [
    "Establish a Windows Server and Ubuntu virtual-machine test environment.",
    "Query Windows Event Logs remotely from Ubuntu over WinRM.",
    "Retrieve structured XML event records and filter by channel, event type, and time.",
    "Compare pull-based WinRM collection against SIEM agent-based forwarding.",
  ],

  toolsAndEnvironment: [
    "Windows Server VM (target host with Security and System event channels)",
    "Ubuntu Linux VM (remote query host)",
    "WinRM (Windows Remote Management)",
    "XML Event Schema & XPath-style time/channel filters",
  ],

  steps: [
    {
      id: "lab-topology",
      heading: "1. Preparing the Two-VM Lab Environment",
      body: [
        "The lab pairs an isolated Windows Server VM with an Ubuntu VM on a private virtual network. WinRM is enabled on the Windows Server host in the lab environment so the Ubuntu host can send authenticated remote queries.",
      ],
      callout: {
        type: "caution",
        text: "In production networks, WinRM should be restricted to encrypted transport (HTTPS), scoped firewall rules, and least-privilege accounts.",
      },
    },
    {
      id: "xml-retrieval",
      heading: "2. Remote Querying and XML Event Retrieval",
      body: [
        "Querying Windows Event Logs over WinRM returns structured XML payloads. Inspecting the raw XML highlights the separation between the <System> metadata block (EventID, Channel, TimeCreated, Level) and <EventData> payload fields.",
      ],
      codeBlock: {
        title: "Illustrative Filtered Event Structure (Sanitized XML)",
        language: "xml",
        isIllustrative: true,
        code: `<Event xmlns="http://schemas.microsoft.com/win/2004/08/events/event">
  <System>
    <EventID>4625</EventID>
    <Level>0</Level>
    <TimeCreated SystemTime="2026-12-12T08:30:00.000Z" />
    <Channel>Security</Channel>
    <Computer>LAB-WIN-SERVER</Computer>
  </System>
</Event>`,
      },
    },
    {
      id: "filtering-logs",
      heading: "3. Filtering by Channel, Event Type, and Time",
      body: [
        "Pulling entire event channels creates unnecessary network overhead. Filtering at query time by channel (Security vs. System), event type/level, and TimeCreated window keeps remote retrieval focused on relevant investigation windows.",
      ],
    },
    {
      id: "pull-vs-push",
      heading: "4. Pull-Based Collection vs. Agent-Based Forwarding",
      body: [
        "Comparing this WinRM workflow with SIEM agents (such as Wazuh) clarifies why production SOC environments favor agent-based forwarding: agents maintain persistent buffering, handle intermittent connectivity, and stream events continuously without polling overhead.",
      ],
    },
  ],

  findingsAndAnalysis: [
    "Pull-based WinRM querying is practical for targeted, on-demand checks and understanding raw Windows Event XML structure.",
    "Agent-based forwarding is better suited for continuous SOC monitoring because it reduces polling latency and handles high event volumes reliably.",
  ],

  lessonsLearned: [
    "Inspecting raw XML event payloads makes it much easier to write accurate SIEM parsing and normalization rules later.",
    "Filtering by channel and time window at the source is critical before scaling any log collection mechanism.",
  ],

  references: [
    {
      label: "Windows Event Log Collection Lab Case Study",
      url: "/projects/windows-event-log-lab",
      note: "Internal portfolio lab overview",
    },
    {
      label: "Microsoft Docs — Windows Event Log",
      url: "https://learn.microsoft.com/en-us/windows/win32/wes/windows-event-log",
    },
  ],
};
