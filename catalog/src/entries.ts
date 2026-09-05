import yaml from "js-yaml";
import type { ComponentType } from "react";

export interface EntryMeta {
  job: string;
  tags?: string[];
  upstream?: string;
  upstream_url?: string;
  upstream_ref?: string;
  license?: string;
  dependencies?: string[];
  /** Copy-in payload, paths relative to registry/. */
  files?: string[];
  variants?: string[];
}

export interface Entry {
  slug: string;
  meta: EntryMeta;
  /** Markdown body after the frontmatter. */
  body: string;
  notice: string | null;
  Demo: ComponentType | null;
  /** Vendored source keyed by the registry-relative path listed in `files`. */
  sources: { path: string; code: string }[];
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/** Adding an Entry is dropping a directory into registry/ — these globs pick it up. */
const records = import.meta.glob("../../registry/*/entry.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const notices = import.meta.glob("../../registry/*/NOTICE.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const demos = import.meta.glob("../../registry/*/demo.tsx", {
  eager: true,
}) as Record<string, { default: ComponentType }>;

const sources = import.meta.glob("../../registry/**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function slugOf(path: string): string {
  return path.split("/").at(-2)!;
}

/** "../../registry/lib/utils.ts" -> "lib/utils.ts" */
function registryRelative(path: string): string {
  return path.replace("../../registry/", "");
}

const sourceByPath = new Map(
  Object.entries(sources).map(([path, code]) => [registryRelative(path), code]),
);

const noticeBySlug = new Map(
  Object.entries(notices).map(([path, text]) => [slugOf(path), text]),
);

const demoBySlug = new Map(
  Object.entries(demos).map(([path, mod]) => [slugOf(path), mod.default]),
);

function parse(path: string, raw: string): Entry {
  const slug = slugOf(path);
  const match = raw.match(FRONTMATTER);

  if (!match) {
    throw new Error(
      `registry/${slug}/entry.md has no frontmatter block. See registry/README.md.`,
    );
  }

  const meta = (yaml.load(match[1]) ?? {}) as EntryMeta;

  if (!meta.job) {
    throw new Error(`registry/${slug}/entry.md is missing the required "job" field.`);
  }

  const sourceList = (meta.files ?? [])
    .map((file) => ({ path: file, code: sourceByPath.get(file) }))
    .filter((s): s is { path: string; code: string } => s.code !== undefined);

  return {
    slug,
    meta,
    body: match[2].trim(),
    notice: noticeBySlug.get(slug) ?? null,
    Demo: demoBySlug.get(slug) ?? null,
    sources: sourceList,
  };
}

export const entries: Entry[] = Object.entries(records)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => a.meta.job.localeCompare(b.meta.job) || a.slug.localeCompare(b.slug));

/** Entries grouped by the phrase that completes "I need a ___". */
export const byJob: { job: string; entries: Entry[] }[] = (() => {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    const list = groups.get(entry.meta.job) ?? [];
    list.push(entry);
    groups.set(entry.meta.job, list);
  }
  return [...groups]
    .map(([job, list]) => ({ job, entries: list }))
    .sort((a, b) => a.job.localeCompare(b.job));
})();

export function search(query: string): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter((e) =>
    [e.slug, e.meta.job, ...(e.meta.tags ?? []), ...(e.meta.variants ?? []), e.meta.upstream ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}
