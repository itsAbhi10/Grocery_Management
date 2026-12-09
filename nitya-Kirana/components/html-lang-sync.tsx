"use client";

import { useEffect } from "react";
import { useParchiStore } from "@/lib/store";

export function HtmlLangSync() {
  const language = useParchiStore((s) => s.language);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = language;
    }
  }, [language]);

  return null;
}
