import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "barangay-theme";

const listeners = new Set<() => void>();
let cached: Theme | null = null;

function readTheme(): Theme {
  if (cached) return cached;
  try {
    // Light mode ang default; dark lang kung ito ang piniling i-save
    cached = window.localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    cached = "light";
  }
  return cached;
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function subscribe(callback: () => void) {
  const onStorage = () => {
    cached = null; // nagbago ang pinili sa ibang tab
    applyTheme(readTheme());
    callback();
  };

  listeners.add(callback);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

// Sa server at sa unang render, laging light para tugma ang HTML
function getServerSnapshot(): Theme {
  return "light";
}

export function setTheme(theme: Theme) {
  cached = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Hindi ma-save ang pinili (halimbawa private mode), pero gagana pa rin sa session na ito
  }
  applyTheme(theme);
  listeners.forEach((listener) => listener());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerSnapshot);

  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(theme === "dark" ? "light" : "dark"),
  };
}
