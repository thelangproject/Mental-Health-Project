"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-blue-mist">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-mist via-cream to-cream" />
      <div
        aria-hidden="true"
        className="absolute -left-32 top-16 -z-10 h-96 w-96 rounded-full bg-sage-soft/50 blur-3xl animate-drift"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-blue-soft/40 blur-3xl animate-float"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-sand/20 blur-3xl"
      />
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />

      <Container className="py-28">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-soft/60 bg-cream/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue backdrop-blur"
          >
            South Windsor Wellness Initiative
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-balance font-display text-5xl leading-[1.08] text-navy sm:text-6xl md:text-7xl"
          >
            Building a{" "}
            <span className="italic text-blue">healthier</span> school
            community, together.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl"
          >
            Supporting student wellbeing through education, expert voices,
            and meaningful action, led by South Windsor students, guided by
            trusted professionals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="/resources" size="lg">
              Explore Resources
            </Button>
            <Button href="/join" variant="outline" size="lg">
              Get Involved
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
