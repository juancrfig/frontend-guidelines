import { useState } from "react";
import {
  ThemeToggle,
  type RectStart,
  type ThemeVariant,
} from "@/theme-toggle/theme-toggle";

/**
 * Exhaustive by construction, like the loader demo: `Record<ThemeVariant, …>`
 * and `Record<RectStart, …>` mean a variant or origin added upstream fails the
 * typecheck here until it is described.
 */
const VARIANTS: Record<ThemeVariant, string> = {
  rectangle: "Straight edge wipes across. The quiet default.",
  circle: "Reveal expands from a point. Reads as a source of light.",
  "circle-blur": "Same reveal, softened. The edge stops being a line.",
  blinds: "Slats open like a shutter. Ignores the origin control.",
};

const STARTS: Record<RectStart, string> = {
  "bottom-up": "from below",
  "top-left": "from the top-left",
  "top-right": "from the top-right",
  "bottom-left": "from the bottom-left",
  "bottom-right": "from the bottom-right",
  center: "from the middle out",
};

const variantNames = Object.keys(VARIANTS) as ThemeVariant[];
const startNames = Object.keys(STARTS) as RectStart[];

export default function ThemeToggleDemo() {
  const [variant, setVariant] = useState<ThemeVariant>("rectangle");
  const [start, setStart] = useState<RectStart>("bottom-up");

  const originUsed = variant !== "blinds";

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="flex flex-col items-center gap-3">
          <ThemeToggle
            variant={variant}
            start={start}
            className="size-12 rounded-full border border-neutral-300 bg-white transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-950 dark:hover:border-neutral-500"
            iconClassName="size-5"
          />
          <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
            Click it. The whole page repaints — the sidebar and this panel are
            part of the transition, which is the thing worth looking at.
          </p>
        </div>
      </div>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Variant
        </h3>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-2">
          {variantNames.map((name) => (
            <button
              key={name}
              onClick={() => setVariant(name)}
              className={
                "rounded-lg border p-3 text-left transition-colors " +
                (name === variant
                  ? "border-neutral-900 dark:border-neutral-100"
                  : "border-neutral-200 hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600")
              }
            >
              <code className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                {name}
              </code>
              <p className="mt-0.5 text-[11px] leading-tight text-neutral-500 dark:text-neutral-400">
                {VARIANTS[name]}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Origin
        </h3>
        <div
          className={
            "flex flex-wrap gap-2 transition-opacity " +
            (originUsed ? "" : "pointer-events-none opacity-40")
          }
        >
          {startNames.map((name) => (
            <button
              key={name}
              onClick={() => setStart(name)}
              title={STARTS[name]}
              className={
                "rounded-full border px-3 py-1 text-[11px] transition-colors " +
                (name === start
                  ? "border-neutral-900 text-neutral-900 dark:border-neutral-100 dark:text-neutral-100"
                  : "border-neutral-200 text-neutral-500 hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600")
              }
            >
              {name}
            </button>
          ))}
        </div>
        {!originUsed && (
          <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
            <code>blinds</code> sweeps the whole viewport, so <code>start</code>{" "}
            does nothing.
          </p>
        )}
      </section>

      <p className="text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-500">
        With <em>Reduce motion</em> on, or in a browser without the View
        Transition API, every option above switches the theme instantly. That is
        the component working, not the demo failing.
      </p>
    </div>
  );
}
