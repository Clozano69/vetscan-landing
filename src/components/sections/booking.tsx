import { BookingCtaBorder } from "@/components/booking-cta-border";
import { BookingWidget } from "@/components/BookingWidget";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { bookingSection } from "@/data/vetscan-data";
import { whatsappUrl } from "@/lib/contact";

/** Acción: sección de conversión con el asistente de agendamiento. */
export function Booking() {
  return (
    <section
      id={bookingSection.id}
      aria-labelledby="booking-title"
      className="overflow-x-clip bg-canvas py-section"
    >
      <Container className="flex flex-col gap-10">
        <SectionHeading
          headingId="booking-title"
          eyebrow={bookingSection.eyebrow}
          title={bookingSection.title}
          description={bookingSection.description}
        />

        <BookingWidget />

        <div className="mx-auto flex flex-col items-center gap-3 text-center sm:flex-row">
          <p className="font-display font-bold">{bookingSection.fallbackPrompt}</p>
          <BookingCtaBorder emphasis="secondary">
            <Button variant="secondary" href={whatsappUrl(bookingSection.fallbackWhatsappMessage)}>
              <WhatsAppIcon size={18} className="text-whatsapp" />
              {bookingSection.fallbackCtaLabel}
            </Button>
          </BookingCtaBorder>
        </div>
      </Container>
    </section>
  );
}
