import type { JournalArticle } from "../../types/article";
import { minisocArticle } from "./minisoc-siem";
import { windowsWinrmArticle } from "./windows-winrm-lab";
import { wazuhMonitoringArticle } from "./wazuh-monitoring";
import { siemFundamentalsDraft } from "./understanding-siem";
import { edrCrowdstrikeDraft } from "./understanding-edr-crowdstrike";

export const articles: JournalArticle[] = [
  minisocArticle,
  windowsWinrmArticle,
  wazuhMonitoringArticle,
  siemFundamentalsDraft,
  edrCrowdstrikeDraft,
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
