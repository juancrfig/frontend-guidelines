import { marked } from "marked";
import { useMemo, useState } from "react";
import { byJob, entries, search, type Entry } from "./entries";

export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(entries[0]?.slug ?? null);
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const matches = useMemo(() => new Set(search(query).map((e) => e.slug)), [query]);
  const entry = entries.find((e) => e.slug === selected) ?? null;

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("workbench-theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <div className="flex min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-neutral-200 dark:border-neutral-800">
        <div className="border-b border-neutral-200 p-4 dark:border-neutral-800">
          <div className="flex items-baseline justify-between">
            <h1 className="text-sm font-semibold tracking-tight">Workbench Catalog</h1>
            <button
              onClick={toggleTheme}
              className="rounded px-1.5 py-0.5 text-xs text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
              title="Loaders inherit currentColor — check both themes"
            >
              {dark ? "light" : "dark"}
            </button>
          </div>
          <p className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
            {entries.length} {entries.length === 1 ? "entry" : "entries"}
          </p>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, tags, variants…"
            className="mt-3 w-full rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs outline-none placeholder:text-neutral-400 focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-neutral-600"
          />
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          {byJob.map(({ job, entries: group }) => {
            const visible = group.filter((e) => matches.has(e.slug));
            if (visible.length === 0) return null;

            return (
              <div key={job} className="mb-4">
                <h2 className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  {job}
                </h2>
                {visible.map((e) => (
                  <button
                    key={e.slug}
                    onClick={() => setSelected(e.slug)}
                    className={
                      "block w-full rounded px-2 py-1.5 text-left text-xs transition-colors " +
                      (e.slug === selected
                        ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                        : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800")
                    }
                  >
                    {e.slug}
                  </button>
                ))}
              </div>
            );
          })}

          {matches.size === 0 && (
            <p className="px-2 text-xs text-neutral-400">No entry matches “{query}”.</p>
          )}
        </nav>

        <p className="border-t border-neutral-200 p-3 text-[10px] leading-relaxed text-neutral-400 dark:border-neutral-800 dark:text-neutral-500">
          Tooling, not blueprint. Entries live in <code>registry/</code>.
        </p>
      </aside>

      <main className="min-w-0 flex-1">
        {entry ? (
          <EntryView entry={entry} />
        ) : (
          <Empty />
        )}
      </main>
    </div>
  );
}

function Empty() {
  return (
    <div className="p-10 text-sm text-neutral-500">
      <p className="font-medium text-neutral-900 dark:text-neutral-100">No entries yet.</p>
      <p className="mt-1">
        Add a directory under <code>registry/</code> with an <code>entry.md</code>. See{" "}
        <code>registry/README.md</code>.
      </p>
    </div>
  );
}

function EntryView({ entry }: { entry: Entry }) {
  const { meta } = entry;
  const html = useMemo(() => marked.parse(entry.body) as string, [entry.body]);

  return (
    <div className="mx-auto max-w-4xl px-8 py-8">
      <header className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
          {meta.job}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">{entry.slug}</h1>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
          {meta.upstream_url ? (
            <a
              href={meta.upstream_url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-200 px-2 py-0.5 text-neutral-600 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-300"
            >
              {meta.upstream} ↗
            </a>
          ) : (
            meta.upstream && <Badge>{meta.upstream}</Badge>
          )}
          {meta.license && <Badge>{meta.license}</Badge>}
          {(meta.tags ?? []).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        {meta.dependencies && meta.dependencies.length > 0 && (
          <CopyRow
            label="install"
            value={`pnpm add ${meta.dependencies.join(" ")}`}
          />
        )}
        {meta.files && meta.files.length > 0 && (
          <CopyRow label="copy in" value={meta.files.join("  ")} />
        )}
      </header>

      {entry.Demo ? (
        <entry.Demo />
      ) : (
        <p className="rounded-lg border border-dashed border-neutral-300 p-6 text-center text-xs text-neutral-500 dark:border-neutral-700">
          No <code>demo.tsx</code> in <code>registry/{entry.slug}/</code>.
        </p>
      )}

      <article
        className="prose-workbench mt-10"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {entry.sources.map((s) => (
        <Source key={s.path} path={s.path} code={s.code} />
      ))}

      {entry.notice && (
        <details className="mt-3 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <summary className="cursor-pointer px-4 py-2.5 text-xs font-medium text-neutral-600 dark:text-neutral-300">
            Upstream notice &amp; licence
          </summary>
          <pre className="overflow-x-auto border-t border-neutral-200 px-4 py-3 text-[11px] leading-relaxed text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
            {entry.notice}
          </pre>
        </details>
      )}
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-neutral-200 px-2 py-0.5 text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
      {children}
    </span>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="mt-2 flex items-center gap-2">
      <span className="w-14 shrink-0 text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
        {label}
      </span>
      <code className="min-w-0 flex-1 truncate rounded bg-neutral-100 px-2 py-1 text-[11px] text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
        {value}
      </code>
      <button
        onClick={() => {
          navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
        className="shrink-0 rounded px-2 py-1 text-[11px] text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}

function Source({ path, code }: { path: string; code: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <details className="mt-3 rounded-lg border border-neutral-200 dark:border-neutral-800">
      <summary className="flex cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-medium text-neutral-600 dark:text-neutral-300">
        <code>{path}</code>
        <span className="text-[10px] font-normal text-neutral-400">
          {(code.length / 1024).toFixed(1)} KB
        </span>
      </summary>
      <div className="border-t border-neutral-200 dark:border-neutral-800">
        <button
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
          className="w-full border-b border-neutral-200 px-4 py-1.5 text-left text-[11px] text-neutral-500 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
        >
          {copied ? "copied to clipboard" : "copy source"}
        </button>
        <pre className="max-h-[28rem] overflow-auto px-4 py-3 text-[11px] leading-relaxed">
          {code}
        </pre>
      </div>
    </details>
  );
}
