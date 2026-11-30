/**
 * Parses command-line or runner output, written as plain text in a `terminal`
 * or `log` code block, into the structure the Terminal panel draws. Runs at
 * build time only.
 *
 * A line can be marked with a workflow-command style prefix, in both the form
 * a step prints (`::error::`) and the form a raw Actions log stores
 * (`##[error]`). The prefix is stripped from the text and only tints the line:
 *
 *   ::group::Title / ::endgroup::   a foldable section
 *   ::error::text                   a red line with an x-circle — a rejection
 *   ::warning::text                 an orange line with an alert icon
 *   ::notice::text                  a blue line with an info icon — a hint
 *   ::debug::text                   a muted debug line
 *
 * Lines starting with "$ " are prompts: the "$" is drawn muted and the command
 * in the primary text colour.
 *
 * Annotation parameters (file=, line=, col=, title=) are kept and shown as a
 * muted location after the message, the way an Actions annotation lists them.
 */

export type Annotation = 'error' | 'warning' | 'notice' | 'debug';

export interface LogLine {
  kind: 'line';
  n: number;
  text: string;
  annotation?: Annotation;
  location?: string;
  prompt?: boolean;
}

export interface LogGroup {
  kind: 'group';
  n: number;
  title: string;
  lines: LogLine[];
}

export type LogItem = LogLine | LogGroup;

const COMMAND = /^(?:::(group|endgroup|error|warning|notice|debug)(?:\s+([^:]*?))?::|##\[(group|endgroup|error|warning|notice|debug)\])(.*)$/;

function location(params?: string): string | undefined {
  if (!params) return undefined;
  const map = Object.fromEntries(
    params
      .split(',')
      .map((p) => p.split('=').map((s) => s.trim()))
      .filter((kv) => kv.length === 2),
  );
  if (!map.file) return map.title || undefined;
  return `${map.file}${map.line ? `#L${map.line}` : ''}${map.col ? `:${map.col}` : ''}`;
}

export function parseLog(source: string): LogItem[] {
  const items: LogItem[] = [];
  let group: LogGroup | null = null;
  let n = 0;

  for (const raw of source.replace(/\r/g, '').split('\n')) {
    const m = raw.match(COMMAND);
    const cmd = m ? (m[1] || m[3]) : undefined;

    if (cmd === 'group') {
      group = { kind: 'group', n: ++n, title: m![4].trim(), lines: [] };
      items.push(group);
      continue;
    }
    if (cmd === 'endgroup') {
      group = null;
      continue;
    }

    const line: LogLine = { kind: 'line', n: ++n, text: raw };
    if (cmd) {
      line.annotation = cmd as Annotation;
      line.text = m![4];
      line.location = location(m![2]);
    } else if (raw.startsWith('$ ')) {
      line.prompt = true;
      line.text = raw.slice(2);
    }
    (group ? group.lines : items).push(line);
  }
  return items;
}
