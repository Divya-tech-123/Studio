"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { processSteps } from "@/data/content";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

/** Interactive stepper: pick a stage to see what happens and what you receive. */
export function Process() {
  const [active, setActive] = useState(0);
  const step = processSteps[active];

  return (
    <section className="py-20 lg:py-28" aria-labelledby="process-title">
      <div className="wrap">
        <div className="max-w-2xl">
          <SectionLabel>Our process</SectionLabel>
          <h2 id="process-title" className="type-lg mt-4">
            Seven clear stages, from first idea to handover
          </h2>
        </div>

        <div role="tablist" aria-label="Project stages" className="relative mt-12 grid grid-cols-7 gap-1 sm:gap-2">
          <span className="absolute top-4 right-[7%] left-[7%] h-0.5 bg-line sm:top-5" aria-hidden />
          <motion.span className="absolute top-4 left-[7%] h-0.5 origin-left bg-bronze sm:top-5" animate={{ width: `${(active / (processSteps.length - 1)) * 86}%` }} transition={{ duration: 0.5 }} aria-hidden />
          {processSteps.map((s, i) => (
            <button key={s.number} role="tab" aria-selected={i === active} aria-controls="process-panel" onClick={() => setActive(i)} className="relative flex min-h-11 flex-col items-center gap-2 py-0.5 text-center sm:py-0">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors sm:size-10 sm:text-sm",
                  i < active ? "border-bronze bg-bronze text-white" : i === active ? "border-bronze bg-white text-bronze" : "border-line bg-white text-muted",
                )}
              >
                {i < active ? <Check className="size-3.5 sm:size-4" strokeWidth={3} /> : i + 1}
              </span>
              <span className={cn("hidden text-sm leading-tight font-medium md:block", i === active ? "text-ink" : "text-muted")}>{s.title}</span>
            </button>
          ))}
        </div>

        <div id="process-panel" role="tabpanel" className="card mt-8 p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-sm font-semibold text-bronze">
                  Stage {active + 1} of {processSteps.length}
                </p>
                <h3 className="type-md mt-2">{step.title}</h3>
                <p className="mt-4 text-body">{step.text}</p>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm font-semibold text-ink">What you receive</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {step.outputs.map((o) => (
                    <li key={o} className="flex items-center gap-2.5 rounded-lg bg-sand px-4 py-3 text-[0.95rem] text-ink">
                      <Check className="size-4 text-bronze" strokeWidth={2.5} /> {o}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-between border-t border-line pt-5">
            <button onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0} className="min-h-10 rounded-lg px-3 text-sm font-semibold text-body hover:bg-sand disabled:opacity-40">
              ← Previous
            </button>
            <button onClick={() => setActive((a) => Math.min(processSteps.length - 1, a + 1))} disabled={active === processSteps.length - 1} className="min-h-10 rounded-lg px-3 text-sm font-semibold text-bronze hover:bg-bronze-wash disabled:opacity-40">
              Next stage →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
