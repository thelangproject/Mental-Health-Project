"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function SiteLoader() {
  const [show, setShow] = useState(false);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = window.sessionStorage.getItem("swwi-loader-seen");
    if (seen) return;
    setShow(true);
    setDone(false);
    const timer = setTimeout(() => {
      setDone(true);
      window.sessionStorage.setItem("swwi-loader-seen", "1");
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep"
          style={{ backgroundColor: "var(--color-navy-deep)" }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full border border-cream/25"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-t-2 border-sage/80"
              />
              <span className="font-display text-xl italic text-cream">S</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="text-xs uppercase tracking-[0.3em] text-cream/70"
            >
              South Windsor Wellness Initiative
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
