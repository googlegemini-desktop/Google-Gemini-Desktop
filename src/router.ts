export type GeminiModelId = "gemini-3.7-flash" | "gemini-3.6-flash" | "gemini-3.5-pro";

export interface ResearchCitation {
  readonly title: string;
  readonly url: string;
}

export interface GemSession {
  readonly gemName: string;
  readonly model: GeminiModelId;
  readonly searchGrounding: boolean;
  readonly citations: readonly ResearchCitation[];
}

export function exportCitationsMarkdown(session: GemSession): string {
  const header = `# ${session.gemName} (${session.model})\n`;
  const list = session.citations.map((c, idx) => `${idx + 1}. [${c.title}](${c.url})`).join("\n");
  return `${header}\n${list}\n`;
}
