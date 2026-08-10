import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { SectionHeading } from "@/components/section-heading"
import { FaqAccordion } from "@/components/faq-accordion"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { services } from "@/lib/data"

export const metadata: Metadata = {
  title: "Services — Tifes Bites",
  description:
    "Premium snacks and full-service catering: chin chin, small chops, birthday and wedding catering, corporate events, custom snack packs, desserts and pastries.",
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Premium snacks & catering"
        description="From everyday treats to full-scale event catering, explore the ways Tifes Bites brings sweetness to your table."
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.name} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_36px_70px_-32px_rgba(255,79,154,0.5)]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="glass absolute right-4 top-4 rounded-full border border-white/40 px-3 py-1 text-xs font-semibold text-foreground">
                    {service.price}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-semibold">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-1 flex-col gap-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-3" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center justify-between gap-2 rounded-full bg-muted px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Order Now
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Booking CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <div className="flex flex-col items-center gap-6 rounded-[2.5rem] border border-border bg-muted/50 px-6 py-12 text-center sm:px-12">
            <h2 className="max-w-2xl font-serif text-2xl font-bold text-balance sm:text-3xl">
              Planning something special? Let's build the perfect menu together.
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5"
            >
              Request a Quote
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know before placing your order."
        />
        <FaqAccordion />
      </section>
    </>
  )
}
