import { config } from "@/scripts/shared/config";
import { spellLeadingNumber } from "@/scripts/shared/utils/numberWords";

export function pascalize(raw: string): string {
  return raw
    .replace(/['"]/g, "")
    .replace(/\(.*?\)/g, "") // drop "(...)" content
    .replace(/&/g, " and ")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

export function sectionFolderName(sectionCrumb: string): string {
  return config.sectionNameMap[sectionCrumb] ?? pascalize(sectionCrumb);
}

export function topicFolderName(topicCrumb: string): string {
  return config.groupFolderNameMap?.[topicCrumb] ?? pascalize(topicCrumb);
}

/**
 * TCP/IP Model folder normalization:
 * - "Layer 2: Data Link" -> "DataLink"
 * - "Layer 1: Physical" -> "Physical"
 * - "Network Access Layer" -> "NetworkAccess"
 * - "Application Layer" -> "Application"
 */
export function tcpipFolderName(raw: string): string {
  const s = raw.trim();

  // "Layer X: Something" -> "Something"
  const m = s.match(/^Layer\s*\d+\s*:\s*(.+)$/i);
  if (m?.[1]) return pascalize(m[1]);

  // drop trailing "Layer"
  return pascalize(s.replace(/\bLayer\b/gi, "").trim());
}

export function safeLazyVarName(parts: string[]): string {
  const name = parts.map(pascalize).join("");
  return `P_${name || "Page"}`;
}

export function isGenericLeafName(name: string): boolean {
  return config.genericLeafNames.has(name);
}

/** Name used inside a file: "72-Hour Plan" -> "SeventyTwoHourPlan" */
export function componentNameFor(raw: string): string {
  return spellLeadingNumber(pascalize(raw)) || "Page";
}

/**
 * Name for a NEW file or folder: lowercase for one word, otherwise camelCase.
 * - "Troubleshooting" -> "troubleshooting"
 * - "HA & Scale" -> "haAndScale"
 * - "PBQs & Labs" -> "pbqsAndLabs"
 */
export function newFileNameFor(raw: string): string {
  const name = componentNameFor(raw);

  const isOneWord = !/[^a-zA-Z0-9]/.test(raw.replace(/\(.*?\)/g, "").trim());
  if (isOneWord) return name.toLowerCase();

  // Lowercase the whole first acronym: PBQs, GNS3, IPv4, HA
  const start = /^(?:IPv\d|[A-Z]{2,}s(?=[A-Z])|[A-Z]{2,}\d+|[A-Z]+(?=[A-Z][a-z]|$)|[A-Z])/;
  return name.replace(start, (x) => x.toLowerCase());
}