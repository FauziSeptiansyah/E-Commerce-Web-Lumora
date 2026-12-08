import type { LegalDocument } from "@/types";
import { Container } from "@/components/ui";
import { PageTitle } from "@/components/common/page-title";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <Container className="grid gap-x-16 pb-16 pt-10 md:grid-cols-[1fr_1.4fr] md:pb-28 md:pt-16">
      <div className="md:sticky md:top-28 md:self-start">
        <PageTitle>{document.title}</PageTitle>
      </div>
      <div className="max-w-3xl space-y-8">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-2 font-serif text-xl">{section.heading}</h2>
            <div className="space-y-2 text-sm leading-relaxed text-muted md:text-base">
              {section.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
      </div>
    </Container>
  );
}
