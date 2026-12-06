"use client";

import { useEffect } from "react";
import { useT } from "@/i18n/use-t";

// Ina-update ang lang attribute ng pahina ayon sa napiling wika (para sa screen reader)
export function LanguageSync() {
  const { lang } = useT();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
