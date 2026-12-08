"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function ShopRegisterGuardPage() {
  const router = useRouter();
  const language = useParchiStore((s) => s.language);
  const shopSessionActive = useParchiStore((s) => s.shopSessionActive);

  useEffect(() => {
    if (shopSessionActive) {
      toast.info(t(language, "alreadyHaveShopMsg"));
      router.replace("/s");
    } else {
      router.replace("/register?role=seller");
    }
  }, [shopSessionActive, language, router]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center p-6 text-sm text-[#5C5B44]">
      {shopSessionActive ? t(language, "alreadyHaveShopMsg") : t(language, "redirectingLabel")}
    </div>
  );
}
