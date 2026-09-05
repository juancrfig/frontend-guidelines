import { useState } from "react";
import { Loader, type LoaderVariant } from "@/loader/loader";

type Group = "Default" | "Progress" | "Expressive" | "Terminal";

const GROUP_ORDER: Group[] = ["Default", "Progress", "Expressive", "Terminal"];

const GROUP_NOTE: Record<Group, string> = {
  Default: "Unremarkable on purpose — for a wait nobody asked to think about.",
  Progress: "Carries real information. Only when progress is genuinely known.",
  Expressive: "For a full-page wait with room to be a small pleasure. Wrong in a button.",
  Terminal: "Reads as 'a machine is working'. Native in monospace, out of place elsewhere.",
};

/**
 * Exhaustive by construction. `Record<LoaderVariant, ...>` means a variant added
 * upstream fails the typecheck here until it is described — the demo cannot
 * silently fall behind the component it previews.
 */
const VARIANTS: Record<LoaderVariant, { group: Group; note: string }> = {
  spinner: { group: "Default", note: "Indeterminate work, in place" },
  dots: { group: "Default", note: "Inline in text or buttons" },
  bars: { group: "Default", note: "Where a horizontal footprint fits" },
  percent: { group: "Progress", note: "Known progress only" },
  morph: { group: "Expressive", note: "Shape-shifting" },
  scramble: { group: "Terminal", note: "Randomising glyphs" },
  comet: { group: "Expressive", note: "Orbiting trail" },
  metaballs: { group: "Expressive", note: "Merging blobs" },
  newton: { group: "Expressive", note: "Newton's cradle" },
  helix: { group: "Expressive", note: "Rotating strand" },
  dither: { group: "Expressive", note: "Dithered fade" },
  "dot-matrix": { group: "Expressive", note: "Grid pulse" },
  ascii: { group: "Terminal", note: "Braille spinner — the CLI default" },
  "ascii-line": { group: "Terminal", note: "| / - \\" },
  "ascii-braille": { group: "Terminal", note: "Denser braille cycle" },
  "ascii-blocks": { group: "Terminal", note: "Block height wave" },
  "ascii-bounce": { group: "Terminal", note: "Single travelling dot" },
};

export default function LoaderDemo() {
  const [size, setSize] = useState(32);
  const [speed, setSpeed] = useState(1);

  const names = Object.keys(VARIANTS) as LoaderVariant[];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/50">
        <label className="flex items-center gap-3 text-sm">
          <span className="text-neutral-500 dark:text-neutral-400">size</span>
          <input
            type="range"
            min={16}
            max={96}
            step={4}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="accent-neutral-900 dark:accent-neutral-100"
          />
          <span className="w-12 tabular-nums text-neutral-500 dark:text-neutral-400">
            {size}px
          </span>
        </label>

        <label className="flex items-center gap-3 text-sm">
          <span className="text-neutral-500 dark:text-neutral-400">speed</span>
          <input
            type="range"
            min={0.4}
            max={3}
            step={0.2}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-neutral-900 dark:accent-neutral-100"
          />
          <span className="w-20 tabular-nums text-neutral-500 dark:text-neutral-400">
            {speed.toFixed(1)}s/cycle
          </span>
        </label>

        <p className="text-xs text-neutral-400 dark:text-neutral-500">
          larger speed = slower
        </p>
      </div>

      {GROUP_ORDER.map((group) => {
        const inGroup = names.filter((n) => VARIANTS[n].group === group);
        if (inGroup.length === 0) return null;

        return (
          <section key={group} className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {group}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {GROUP_NOTE[group]}
              </p>
            </div>

            <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
              {inGroup.map((name) => (
                <figure
                  key={name}
                  className="group flex flex-col items-center gap-3 rounded-lg border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-600"
                >
                  <div className="flex h-24 w-full items-center justify-center text-neutral-900 dark:text-neutral-100">
                    <Loader variant={name} size={size} speed={speed} />
                  </div>
                  <figcaption className="text-center">
                    <code className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                      {name}
                    </code>
                    <p className="mt-0.5 text-[11px] leading-tight text-neutral-500 dark:text-neutral-400">
                      {VARIANTS[name].note}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
