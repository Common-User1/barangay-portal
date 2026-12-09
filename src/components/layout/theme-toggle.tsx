"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { useT } from "@/i18n/use-t";

export function ThemeToggle() {
  const { t } = useT();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      className="size-9 px-0 [@media(pointer:coarse)]:w-11"
      aria-label={isDark ? t("pref.toLight") : t("pref.toDark")}
      onClick={toggleTheme}
    >
      {isDark ? (
        <Sun aria-hidden="true" className="size-4" />
      ) : (
        <Moon aria-hidden="true" className="size-4" />
      )}
    </Button>
  );
}
