import type { ReactNode } from "react";
import Image from "next/image";
import logo from "@/assets/images/logo.png";
import { LocaleSwitcher } from "@/components/layout/header/locale-switcher";
import { Link } from "@/i18n/navigation";
import { initPage, type LocaleParams } from "@/lib/page";

/** Distraction-free shell for authentication and checkout. */
export default async function FocusLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  await initPage({ params });
  return (
    <div className="min-h-dvh">
      <header className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-line px-4 py-3">
        <span />
        <Link href="/"><Image src={logo} alt="Lumora" priority className="h-8 w-auto" /></Link>
        <div className="justify-self-end"><LocaleSwitcher /></div>
      </header>
      <main className="px-4 py-8 md:py-14">{children}</main>
    </div>
  );
}
