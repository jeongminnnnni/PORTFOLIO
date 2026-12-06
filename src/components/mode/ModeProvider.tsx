"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultMode, isMode, modeCopy, type Mode } from "@/content/portfolio";

export const MODE_STORAGE_KEY = "portfolio-mode";

type ModeState = { mode: Mode; setMode: (mode: Mode) => void };

const ModeContext = createContext<ModeState>({ mode: defaultMode, setMode: () => {} });

/**
 * Runs before paint: if ?mode= or a saved mode differs from the default, hide the page
 * until React has swapped the copy, so visitors never see the other mode flash.
 */
export const modeBootScript = `(function(){try{var q=new URLSearchParams(location.search).get("mode");var m=(q==="ax"||q==="pm")?q:localStorage.getItem("${MODE_STORAGE_KEY}");if((m==="ax"||m==="pm")&&m!=="${defaultMode}")document.documentElement.classList.add("mode-pending");setTimeout(function(){document.documentElement.classList.remove("mode-pending")},2000);}catch(e){}})();`;

/** ?mode= wins and is remembered; otherwise the saved mode; otherwise the default. */
function resolveMode(): Mode {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("mode");
    if (isMode(fromUrl)) {
      localStorage.setItem(MODE_STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    const saved = localStorage.getItem(MODE_STORAGE_KEY);
    if (isMode(saved)) return saved;
  } catch {
    // Storage blocked: fall back to the default.
  }
  return defaultMode;
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(defaultMode);

  useEffect(() => {
    // Reading the URL and storage has to wait for the client; the boot script hides the swap.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setModeState(resolveMode());
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("mode-pending");
  }, [mode]);

  const setMode = useCallback((next: Mode) => {
    try {
      localStorage.setItem(MODE_STORAGE_KEY, next);
    } catch {
      // Ignore: the choice still applies to this page view.
    }
    setModeState(next);
  }, []);

  return <ModeContext.Provider value={{ mode, setMode }}>{children}</ModeContext.Provider>;
}

export function useMode() {
  return useContext(ModeContext);
}

export function useModeCopy() {
  return modeCopy[useMode().mode];
}
