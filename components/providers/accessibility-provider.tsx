"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type FontScale = "default" | "large" | "larger";

interface AccessibilityState {
  fontScale: FontScale;
  reducedMotion: boolean;
  highContrast: boolean;
  readingMode: boolean;
  setFontScale: (scale: FontScale) => void;
  setReducedMotion: (value: boolean) => void;
  setHighContrast: (value: boolean) => void;
  setReadingMode: (value: boolean) => void;
  reset: () => void;
}

const STORAGE_KEY = "swwi-accessibility";

const AccessibilityContext = createContext<AccessibilityState | null>(null);

const fontScaleMap: Record<FontScale, string> = {
  default: "100%",
  large: "112.5%",
  larger: "125%",
};

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [fontScale, setFontScale] = useState<FontScale>("default");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [readingMode, setReadingMode] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.fontScale) setFontScale(parsed.fontScale);
        if (typeof parsed.reducedMotion === "boolean")
          setReducedMotion(parsed.reducedMotion);
        if (typeof parsed.highContrast === "boolean")
          setHighContrast(parsed.highContrast);
        if (typeof parsed.readingMode === "boolean")
          setReadingMode(parsed.readingMode);
      } else {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (prefersReduced) setReducedMotion(true);
      }
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.style.fontSize = fontScaleMap[fontScale];
    root.classList.toggle("no-motion", reducedMotion);
    root.classList.toggle("reading-mode", readingMode);
    if (highContrast) {
      root.setAttribute("data-contrast", "high");
    } else {
      root.removeAttribute("data-contrast");
    }
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ fontScale, reducedMotion, highContrast, readingMode }),
    );
  }, [fontScale, reducedMotion, highContrast, readingMode, hydrated]);

  const value = useMemo(
    () => ({
      fontScale,
      reducedMotion,
      highContrast,
      readingMode,
      setFontScale,
      setReducedMotion,
      setHighContrast,
      setReadingMode,
      reset: () => {
        setFontScale("default");
        setReducedMotion(false);
        setHighContrast(false);
        setReadingMode(false);
      },
    }),
    [fontScale, reducedMotion, highContrast, readingMode],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider",
    );
  }
  return ctx;
}
