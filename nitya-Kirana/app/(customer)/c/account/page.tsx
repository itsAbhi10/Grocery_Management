"use client";

import Link from "next/link";
import { AccountShell } from "@/components/customer/account-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { t } from "@/lib/i18n";
import { useParchiStore } from "@/lib/store";

export default function CustomerAccountHubPage() {
  const language = useParchiStore((s) => s.language);
  const activeCustomerId = useParchiStore((s) => s.activeCustomerId);
  const customers = useParchiStore((s) => s.customers);
  const orders = useParchiStore((s) => s.orders);
  const supportTickets = useParchiStore((s) => s.supportTickets);

  const customer = customers.find((c) => c.id === activeCustomerId) ?? customers[0];
  const defaultAddr = customer?.addresses.find((a) => a.isDefault) ?? customer?.addresses[0];
  const custOrders = orders.filter((o) => o.customerId === customer?.id);
  const openTickets = supportTickets.filter(
    (tk) => tk.customerId === customer?.id && tk.status !== "resolved"
  );

  return (
    <AccountShell>
      <div className="space-y-4">
        <div className="signboard-band bg-surface-white p-5 space-y-2">
          <h1 className="font-display text-2xl font-bold text-ink">
            {t(language, "accountOverviewTitle")}
          </h1>
          <p className="text-sm text-ink-muted">
            {t(language, "accountOverviewDesc")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{t(language, "menuAddressBook")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-ink-muted">
                {defaultAddr
                  ? `${defaultAddr.label}: ${defaultAddr.line1}, ${defaultAddr.society}`
                  : t(language, "noDefaultAddress")}
              </p>
              <Link href="/c/account/addresses">
                <Button size="sm" variant="outline">
                  {t(language, "manageAddressesBtn")}
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{t(language, "menuCustomerSupport")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-ink-muted">
                {openTickets.length} {t(language, "openTicketsCountLabel")} | {custOrders.length}{" "}
                {t(language, "totalOrdersCountLabel")}
              </p>
              <div className="flex flex-wrap gap-2">
                <Link href="/c/account/support">
                  <Button size="sm" variant="outline">
                    {t(language, "menuCustomerSupport")}
                  </Button>
                </Link>
                <Link href="/c/account/help">
                  <Button size="sm" variant="secondary">
                    {t(language, "menuNeedHelp")}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AccountShell>
  );
}
