"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

const FRAME_SIZES: Record<360 | 390 | 430, { width: number; height: number }> = {
  360: { width: 360, height: 740 },
  390: { width: 390, height: 844 },
  430: { width: 430, height: 932 },
};

function subscribeNoop() {
  return () => {};
}

function getIsEmbedSnapshot() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("embed") === "1";
}

function subscribeResize(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

let cachedViewport = { width: 1280, height: 800 };
function getViewportSnapshot() {
  if (typeof window === "undefined") return cachedViewport;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (cachedViewport.width !== w || cachedViewport.height !== h) {
    cachedViewport = { width: w, height: h };
  }
  return cachedViewport;
}

const SERVER_VIEWPORT = { width: 1280, height: 800 };

export function MobileViewShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const language = useParchiStore((s) => s.language);
  const mobileViewByModule = useParchiStore((s) => s.mobileViewByModule);
  const mobileViewWidthByModule = useParchiStore((s) => s.mobileViewWidthByModule);
  const setMobileView = useParchiStore((s) => s.setMobileView);
  const setMobileViewWidth = useParchiStore((s) => s.setMobileViewWidth);

  const isEmbed = useSyncExternalStore(subscribeNoop, getIsEmbedSnapshot, () => false);
  const viewport = useSyncExternalStore(
    subscribeResize,
    getViewportSnapshot,
    () => SERVER_VIEWPORT
  );

  const activeModule: "customer" | "shop" | null = pathname.startsWith("/c")
    ? "customer"
    : pathname.startsWith("/s")
    ? "shop"
    : null;

  const isDesktopOrTablet = viewport.width >= 768;
  const isActive = Boolean(
    !isEmbed && activeModule && isDesktopOrTablet && mobileViewByModule[activeModule]
  );

  // Sync persisted Zustand store across parent & iframe windows
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key.includes("parchi")) {
        void useParchiStore.persist.rehydrate();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Inside embed iframe: report route changes to parent so reload keeps the same screen
  useEffect(() => {
    if (!isEmbed || typeof window === "undefined" || window.parent === window) return;
    const params = new URLSearchParams(window.location.search);
    params.delete("embed");
    const qs = params.toString();
    const cleanPath = `${pathname}${qs ? `?${qs}` : ""}`;
    window.parent.postMessage({ type: "nitya:route", path: cleanPath }, window.location.origin);
  }, [isEmbed, pathname]);

  // In parent: listen for route updates from iframe & Escape key to exit mobile view
  useEffect(() => {
    if (!isActive || !activeModule) return;

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type === "nitya:route" && typeof e.data.path === "string") {
        if (window.location.pathname + window.location.search !== e.data.path) {
          window.history.replaceState(null, "", e.data.path);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileView(activeModule, false);
      }
    };

    window.addEventListener("message", onMessage);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isActive, activeModule, setMobileView]);

  const iframeSrc =
    isActive && activeModule
      ? `${pathname}${pathname.includes("?") ? "&" : "?"}embed=1`
      : "";

  if (!isActive || !activeModule) {
    return <>{children}</>;
  }

  const widthChoice = mobileViewWidthByModule[activeModule] ?? 390;
  const dims = FRAME_SIZES[widthChoice];
  const availH = Math.max(360, viewport.height - 170);
  const availW = Math.max(300, viewport.width - 48);
  const scale = Math.min(1, availH / (dims.height + 16), availW / (dims.width + 16));
  const scaledOuterH = Math.round((dims.height + 16) * scale);
  const scaledOuterW = Math.round((dims.width + 16) * scale);

  return (
    <div className="flex flex-1 flex-col items-center bg-[#F1EEEA] px-4 py-3 overflow-hidden">
      {/* Controls Bar: Width Chips + Exit */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#C7B3A2] bg-[#FFFFFF] px-3 py-1.5 shadow-sm">
        <span className="text-xs font-semibold text-[#5C5B44] px-1">
          {t(language, "mobilePreviewWidthLabel")}:
        </span>
        {([360, 390, 430] as const).map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setMobileViewWidth(activeModule, w)}
            aria-pressed={widthChoice === w}
            className={`min-h-8 rounded-full px-3 text-xs font-semibold transition-colors ${
              widthChoice === w
                ? "bg-[#609E31] text-white"
                : "bg-[#F1EEEA] text-[#31310F] hover:bg-[#DFD3B1]"
            }`}
          >
            {w} px
          </button>
        ))}
        <button
          type="button"
          onClick={() => setMobileView(activeModule, false)}
          className="inline-flex min-h-8 items-center gap-1 rounded-full border border-[#C7B3A2] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#31310F] hover:bg-[#DFD3B1]"
        >
          <X className="size-3.5" />
          <span>{t(language, "exitMobileView")}</span>
        </button>
      </div>

      {/* Scaled Phone Frame Wrapper */}
      <div
        style={{ width: scaledOuterW, height: scaledOuterH }}
        className="relative flex items-start justify-center"
      >
        <div
          style={{
            width: dims.width + 16,
            height: dims.height + 16,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className="rounded-[28px] border-[3px] border-[#C7B3A2] bg-[#31310F] p-1.5 shadow-2xl"
        >
          <iframe
            key={activeModule}
            src={iframeSrc}
            title={t(language, "mobilePreviewFrameTitle")}
            style={{ width: dims.width, height: dims.height }}
            className="block rounded-[22px] border-0 bg-[#F1EEEA]"
          />
        </div>
      </div>
    </div>
  );
}
