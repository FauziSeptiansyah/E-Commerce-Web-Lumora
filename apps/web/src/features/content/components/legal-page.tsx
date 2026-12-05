import type { LegalDocument } from "@lumora/types";
import { Container } from "@lumora/ui";
import { PageTitle } from "@/components/common/page-title";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <Container className="max-w-3xl pt-10">
      <PageTitle>{document.title}</PageTitle>
      <div className="space-y-8">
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
