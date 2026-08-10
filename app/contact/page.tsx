import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/social-icons"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Contact — Tifes Bites",
  description:
    "Get in touch with Tifes Bites to place an order or request catering. Call, email or send us a message.",
}

const info = [
  { icon: Phone, label: "Phone", value: "+234 9017920575" },
  { icon: Mail, label: "Email", value: "ameerahi775@gmail.com" },
  { icon: MapPin, label: "Location", value: "Bariga, Lagos, Nigeria" },
  { icon: Clock, label: "Business Hours", value: "Mon–Sat: 9am – 8pm" },
]

const socials = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
  { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
  { icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/2349017920575" },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk sweetness"
        description="Have a question, a craving, or an event to plan? We'd love to hear from you — reach out and we'll take care of the rest."
      />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal direction="right">
            <ContactForm />
          </Reveal>

          <Reveal direction="left" className="flex flex-col gap-6">
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold">Business Information</h2>
              <ul className="mt-6 flex flex-col gap-5">
                {info.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p className="font-medium">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-border pt-6">
                <p className="text-sm font-medium">Follow us</p>
                <div className="mt-3 flex items-center gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Icon className="size-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Tifes Bites location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=3.30%2C6.42%2C3.50%2C6.55&layer=mapnik"
                className="h-64 w-full grayscale-[20%]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
