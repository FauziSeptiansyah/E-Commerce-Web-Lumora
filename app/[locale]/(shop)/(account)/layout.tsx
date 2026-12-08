import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { initPage, type LocaleParams } from "@/lib/page";
import { AccountNav } from "@/features/account/components/account-nav";

// No route protection yet: add it together with the auth service.
export default async function AccountLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  await initPage({ params });
  const t = await getTranslations("account");
  return (
    <Container className="grid gap-8 pb-16 pt-6 md:grid-cols-[16rem_1fr] md:gap-16 md:pb-28 md:pt-12">
      <aside className="min-w-0 space-y-4">
        <div>
          <p className="font-serif text-3xl">{t("greeting")}</p>
          <p className="text-xs text-muted">{t("subtitle")}</p>
        </div>
        <AccountNav />
      </aside>
      <div className="w-full min-w-0 max-w-5xl">{children}</div>
    </Container>
  );
}
