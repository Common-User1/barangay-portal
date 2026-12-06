import { useSyncExternalStore } from "react";
import { messages, type Lang, type MessageKey } from "@/i18n/messages";

const STORAGE_KEY = "barangay-lang";

type Params = Record<string, string | number>;

const listeners = new Set<() => void>();
let cached: Lang | null = null;

function readLanguage(): Lang {
  if (cached) return cached;
  try {
    cached =
      window.localStorage.getItem(STORAGE_KEY) === "fil" ? "fil" : "en";
  } catch {
    cached = "en";
  }
  return cached;
}

function subscribe(callback: () => void) {
  const onStorage = () => {
    cached = null; // nagbago ang pinili sa ibang tab
    callback();
  };

  listeners.add(callback);
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

// Sa server at sa unang render, laging English ang ginagamit para tugma ang HTML
function getServerSnapshot(): Lang {
  return "en";
}

export function setLanguage(lang: Lang) {
  cached = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Hindi ma-save ang pinili (halimbawa private mode), pero gagana pa rin sa session na ito
  }
  listeners.forEach((listener) => listener());
}

function format(text: string, params?: Params) {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match
  );
}

export function useT() {
  const lang = useSyncExternalStore(subscribe, readLanguage, getServerSnapshot);
  const dictionary = messages[lang];

  // Para sa mga susing alam na natin (may TypeScript na pagsusuri)
  function t(key: MessageKey, params?: Params) {
    return format(dictionary[key], params);
  }

  // Para sa mga mensaheng maaaring susi o ordinaryong teksto (halimbawa mula sa mga error)
  function tMessage(message: string) {
    return Object.prototype.hasOwnProperty.call(dictionary, message)
      ? dictionary[message as MessageKey]
      : message;
  }

  const locale = lang === "fil" ? "fil-PH" : "en-PH";

  return { t, tMessage, lang, locale };
}
