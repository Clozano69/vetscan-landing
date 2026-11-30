import { BookingCtaBorder } from "@/components/booking-cta-border";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqSection, faqs } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";
import { FaqAccordion } from "./faq-accordion";

/** Datos estructurados schema.org/FAQPage generados desde los mismos datos. */
function faqJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }).replace(/</g, "\\u003c");
}

/** Resolución de objeciones antes del cierre. */
export function Faq() {
  return (
    <section
      id={faqSection.id}
      aria-labelledby="faq-title"
      className="overflow-x-clip bg-pearl py-section"
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            align="start"
            headingId="faq-title"
            eyebrow={faqSection.eyebrow}
            title={faqSection.title}
            description={faqSection.description}
          />
          <div className="flex flex-col items-start gap-3">
            <p className="font-display font-bold">{faqSection.footerPrompt}</p>
            <BookingCtaBorder emphasis="secondary" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                href={whatsappUrl(faqSection.footerWhatsappMessage)}
                className="w-full sm:w-auto"
              >
                <WhatsAppIcon size={18} className="text-whatsapp" />
                {faqSection.footerCtaLabel}
              </Button>
            </BookingCtaBorder>
          </div>
        </div>

        <FaqAccordion
          items={faqs.map(({ id, question, answer }) => ({ id, question, answer }))}
        />
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd() }}
      />
    </section>
  );
}
