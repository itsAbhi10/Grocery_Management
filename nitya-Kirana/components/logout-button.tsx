"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export function LogoutButton({
  role,
  variant = "outline",
  className,
}: {
  role: "customer" | "shop" | "admin";
  variant?: "outline" | "destructive" | "ghost";
  className?: string;
}) {
  const router = useRouter();
  const logoutRole = useParchiStore((s) => s.logoutRole);
  const language = useParchiStore((s) => s.language);
  const [open, setOpen] = useState(false);

  const label = t(language, "logout");
  const confirmTitle = t(language, "logoutConfirmTitle");
  const confirmDesc = t(language, "logoutConfirmDesc");

  function handleConfirm() {
    logoutRole(role);
    setOpen(false);
    toast.info(t(language, "loggedOutToast"));
    router.replace("/");
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant={variant} className={className}>
            <LogOut className="size-4" />
            <span>{label}</span>
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{confirmTitle}</DialogTitle>
          <DialogDescription>{confirmDesc}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            {t(language, "cancel")}
          </Button>
          <Button variant="destructive" onClick={handleConfirm}>
            {label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
