import { Container } from "@lumora/ui";
import { useTranslations } from "next-intl";
import Image from "next/image";
import wordmark from "@/assets/images/brand/wordmark.png";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/config/site";
import { NewsletterForm } from "./newsletter-form";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const columns = [
    { title: t("shop"), links: [[nav("men"), "/product?category=men"], [nav("women"), "/product?category=women"], [t("popular"), "/product"], [nav("newIn"), "/product?sort=newest"]] },
    { title: t("company"), links: [[nav("about"), "/about"], [nav("stores"), "/stores"], [nav("campaign"), "/campaign"], [nav("collection"), "/collection"]] },
    { title: t("help"), links: [[t("contact"), `mailto:${SITE.supportEmail}`], [t("privacy"), "/privacy-policy"], [t("terms"), "/terms-of-service"]] },
  ];
  return (
    <footer className="overflow-hidden bg-ink py-12 text-canvas md:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr_1fr]">
        <address className="text-sm not-italic leading-relaxed text-canvas/60">
          <strong className="block text-canvas">Lumora Fashion Store</strong>
          {SITE.address}<br />{SITE.phone}
        </address>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider">{column.title}</h2>
              <ul>
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("mailto:")
                      ? <a href={href} className="inline-block py-1.5 text-sm text-canvas/60 hover:text-canvas">{label}</a>
                      : <Link href={href} className="inline-block py-1.5 text-sm text-canvas/60 hover:text-canvas">{label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider">{t("newsletter")}</h2>
          <p className="text-sm text-canvas/60">{t("newsletterText")}</p>
          <NewsletterForm />
        </div>
      </Container>
      <Container className="mt-10"><Image src={wordmark} alt="" sizes="(min-width: 1280px) 1200px, 100vw" className="h-auto w-full invert" /></Container>
    </footer>
  );
}
