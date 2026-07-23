"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { primaryNav, secondaryNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { SearchModal } from "./search-modal";
import { AccessibilityPanel } from "./accessibility-panel";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/85 backdrop-blur-md border-b border-blue-mist"
          : "bg-transparent",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-lg text-navy"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-cream">
            <span className="font-display text-base italic">S</span>
          </span>
          <span className="hidden sm:inline">{site.name}</span>
          <span className="sm:hidden">{site.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-sm font-medium text-ink-soft transition-colors hover:text-navy",
                pathname === item.href && "text-navy",
              )}
            >
              {item.label}
              {pathname === item.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-sage"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden md:flex md:items-center md:gap-1">
            <SearchModal />
            <AccessibilityPanel />
            {mounted && (
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                aria-label="Toggle dark mode"
                className="flex h-10 w-10 items-center justify-center rounded-full text-navy transition hover:bg-navy/[0.06]"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
            )}
          </div>

          <Button
            href="/join"
            size="sm"
            className="ml-2 hidden lg:inline-flex"
          >
            Get Involved
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/[0.06] lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-navy-deep/40 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-cream p-6"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-xl text-navy">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-navy/[0.06]"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="mb-6 flex items-center gap-2">
                <SearchModal />
                <AccessibilityPanel />
                {mounted && (
                  <button
                    type="button"
                    onClick={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                    aria-label="Toggle dark mode"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-navy hover:bg-navy/[0.06]"
                  >
                    {resolvedTheme === "dark" ? (
                      <Sun className="h-5 w-5" />
                    ) : (
                      <Moon className="h-5 w-5" />
                    )}
                  </button>
                )}
              </div>

              <nav className="flex flex-col gap-1" aria-label="Mobile primary">
                {primaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-3 py-3 font-display text-xl text-navy transition hover:bg-blue-mist/50",
                      pathname === item.href && "bg-blue-mist/60",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="my-6 h-px bg-blue-mist" />

              <nav className="flex flex-col gap-1" aria-label="Mobile secondary">
                {secondaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-3 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-blue-mist/50 hover:text-navy"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Button href="/join" className="mt-8 w-full">
                Get Involved
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
