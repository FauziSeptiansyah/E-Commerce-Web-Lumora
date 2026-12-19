import { Container } from "@/components/ui";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { redirect } from "@/i18n/navigation";
import { getProfile } from "@/lib/customer";
import { initPage, type LocaleParams } from "@/lib/page";
import { signInHref } from "@/lib/sign-in";
import { AccountNav } from "@/features/account/components/account-nav";
import { getUnreadCount } from "@/features/notifications/service";

// Halaman akun hanya untuk pelanggan yang sudah masuk.
export default async function AccountLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const { locale } = await initPage({ params });
  const profile = await getProfile();
  if (!profile) return redirect({ href: await signInHref(), locale });
  const t = await getTranslations("account");
  return (
    <Container className="grid gap-8 pb-16 pt-6 md:grid-cols-[16rem_1fr] md:gap-16 md:pb-28 md:pt-12">
      <aside className="min-w-0 space-y-4">
        <div>
          <p className="font-serif text-3xl">{t("greeting", { name: profile.firstName })}</p>
          <p className="text-xs text-muted">{t("subtitle")}</p>
        </div>
        <AccountNav unread={await getUnreadCount()} />
      </aside>
      <div className="w-full min-w-0 max-w-5xl">{children}</div>
    </Container>
  );
}
