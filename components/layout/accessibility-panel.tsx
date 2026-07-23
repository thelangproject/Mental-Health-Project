"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Accessibility, BookOpen, Contrast, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { useAccessibility } from "@/components/providers/accessibility-provider";
import { cn } from "@/lib/utils";

const fontOptions: { value: "default" | "large" | "larger"; label: string }[] = [
  { value: "default", label: "A" },
  { value: "large", label: "A+" },
  { value: "larger", label: "A++" },
];

export function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const {
    fontScale,
    setFontScale,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast,
    readingMode,
    setReadingMode,
    reset,
  } = useAccessibility();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Accessibility settings"
        className="flex h-10 w-10 items-center justify-center rounded-full text-navy transition hover:bg-navy/[0.06]"
      >
        <Accessibility className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-navy-deep/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Accessibility settings"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[95] h-full w-full max-w-sm overflow-y-auto border-l border-blue-mist bg-cream p-6 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-display text-2xl text-navy">
                  Accessibility
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close accessibility settings"
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-navy/[0.06]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-8">
                <section>
                  <h3 className="mb-3 text-sm font-semibold text-ink-soft">
                    Text size
                  </h3>
                  <div className="flex gap-2">
                    {fontOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFontScale(opt.value)}
                        aria-pressed={fontScale === opt.value}
                        className={cn(
                          "flex-1 rounded-2xl border px-3 py-3 text-sm font-medium transition",
                          fontScale === opt.value
                            ? "border-navy bg-navy text-cream"
                            : "border-blue-mist text-navy hover:border-blue-soft",
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </section>

                <ToggleRow
                  icon={<RotateCcw className="h-5 w-5" />}
                  label="Reduce motion"
                  description="Minimizes animations and transitions site-wide."
                  checked={reducedMotion}
                  onChange={setReducedMotion}
                />

                <ToggleRow
                  icon={<Contrast className="h-5 w-5" />}
                  label="High contrast"
                  description="Increases color contrast for better readability."
                  checked={highContrast}
                  onChange={setHighContrast}
                />

                <ToggleRow
                  icon={<BookOpen className="h-5 w-5" />}
                  label="Reading mode"
                  description="Widens line height and spacing on article pages."
                  checked={readingMode}
                  onChange={setReadingMode}
                />

                <button
                  type="button"
                  onClick={reset}
                  className="text-sm font-medium text-blue underline underline-offset-4 hover:text-navy"
                >
                  Reset to defaults
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function ToggleRow({
  icon,
  label,
  description,
  checked,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-blue-mist pt-6">
      <div className="flex gap-3">
        <span className="mt-0.5 text-blue">{icon}</span>
        <div>
          <p className="text-sm font-semibold text-navy">{label}</p>
          <p className="text-xs text-ink-soft">{description}</p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-sage" : "bg-blue-mist",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}
