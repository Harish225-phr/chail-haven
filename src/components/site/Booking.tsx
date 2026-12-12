import { useState, type FormEvent } from "react";
import { MessageCircle, Phone, MapPin, Mail, Clock } from "lucide-react";
import { Reveal, SectionHeading, OutlineButton } from "./primitives";
import { HOTEL, telLink, waLink } from "@/lib/hotel";

const field =
  "w-full border border-border bg-card px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold";
const label = "block text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground";

export function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "Balcony Mountain-View Room",
    notes: "",
  });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${HOTEL.name}, I would like to request a booking.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Check-in: ${form.checkIn || "To be confirmed"}`,
      `Check-out: ${form.checkOut || "To be confirmed"}`,
      `Guests: ${form.guests}`,
      `Room type: ${form.roomType}`,
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:px-10">
        <div id="contact">
          <SectionHeading
            eyebrow="Reservations"
            title="Book Your Stay on WhatsApp."
            intro="Send us your dates and we will confirm availability and tariff personally, usually within a few minutes."
          />
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-6">
              <li className="flex gap-4">
                <Phone className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <p className={label}>Phone & WhatsApp</p>
                  <a href={telLink} className="mt-1 block text-lg text-primary hover:text-gold">
                    {HOTEL.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <p className={label}>Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {HOTEL.address}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <p className={label}>Front Desk</p>
                  <p className="mt-1 text-sm text-muted-foreground">Open 24 hours</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <p className={label}>Getting Here</p>
                  <a
                    href={HOTEL.mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-muted-foreground underline-offset-4 hover:text-gold hover:underline"
                  >
                    Get directions on Google Maps
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10">
              <OutlineButton
                href={waLink(`Hello ${HOTEL.name}, I have a question about my stay.`)}
                target="_blank"
              >
                <MessageCircle className="size-3.5" /> Chat on WhatsApp
              </OutlineButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="border border-border bg-secondary p-7 sm:p-10">
            <h3 className="text-3xl text-primary">Enquiry Form</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill in your details — the form opens WhatsApp with your request ready to send.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className={label} htmlFor="name">
                  Full Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={`${field} mt-2`}
                />
              </div>
              <div>
                <label className={label} htmlFor="phone">
                  Phone Number
                </label>
                <input
                  id="phone"
                  required
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="+91"
                  className={`${field} mt-2`}
                />
              </div>
              <div>
                <label className={label} htmlFor="checkin">
                  Check-in
                </label>
                <input
                  id="checkin"
                  type="date"
                  value={form.checkIn}
                  onChange={set("checkIn")}
                  className={`${field} mt-2`}
                />
              </div>
              <div>
                <label className={label} htmlFor="checkout">
                  Check-out
                </label>
                <input
                  id="checkout"
                  type="date"
                  value={form.checkOut}
                  onChange={set("checkOut")}
                  className={`${field} mt-2`}
                />
              </div>
              <div>
                <label className={label} htmlFor="guests">
                  Guests
                </label>
                <input
                  id="guests"
                  type="number"
                  min="1"
                  value={form.guests}
                  onChange={set("guests")}
                  className={`${field} mt-2`}
                />
              </div>
              <div>
                <label className={label} htmlFor="room">
                  Room Type
                </label>
                <select
                  id="room"
                  value={form.roomType}
                  onChange={set("roomType")}
                  className={`${field} mt-2`}
                >
                  <option>Balcony Mountain-View Room</option>
                  <option>Family Room</option>
                  <option>Premium Valley-View Room</option>
                  <option>Cosy Double Room</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="notes">
                  Special Requests
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={set("notes")}
                  placeholder="Anything we should know?"
                  className={`${field} mt-2 resize-none`}
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-2 bg-gold px-8 py-4 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-charcoal transition-colors hover:bg-gold-soft"
            >
              <MessageCircle className="size-4" /> Send on WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
