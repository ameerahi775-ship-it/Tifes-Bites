import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Eye, Heart, Lightbulb, ShieldCheck, Sparkles, Target } from "lucide-react"
import { PageHero } from "@/components/page-hero"
import { SectionHeading } from "@/components/section-heading"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "About — Tifes Bites",
  description:
    "The Tifes Bites story: how a passion for homemade snacks grew into a trusted premium snack and catering brand.",
}

const values = [
  { icon: Sparkles, title: "Quality", description: "Premium ingredients and craftsmanship in every batch." },
  { icon: Heart, title: "Freshness", description: "Made daily so every bite tastes just-baked." },
  { icon: ShieldCheck, title: "Customer Satisfaction", description: "Your delight is the measure of our success." },
  { icon: Target, title: "Integrity", description: "Honest pricing, honest ingredients, always." },
  { icon: Lightbulb, title: "Innovation", description: "New flavours and ideas to keep things exciting." },
]

const timeline = [
  { year: "2019", title: "A Sweet Beginning", description: "Tifes Bites started in a home kitchen with a single batch of chin chin shared with friends." },
  { year: "2021", title: "Growing Demand", description: "Word spread fast. We expanded our menu with small chops, pastries and custom cakes." },
  { year: "2023", title: "Catering & Events", description: "We began catering weddings, birthdays and corporate events across the city." },
  { year: "2026", title: "A Trusted Brand", description: "Today, thousands of customers trust Tifes Bites for premium taste and unforgettable moments." },
]

const team = [
  { name: "Tife A.", role: "Founder & Head Chef", image: "/images/team-1.png" },
  { name: "Emeka O.", role: "Pastry Chef", image: "/images/team-2.png" },
  { name: "Zainab B.", role: "Events Coordinator", image: "/images/team-3.png" },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Our Story"
        description="How Tifes Bites started with passion and grew into a trusted snack and catering brand delivering premium quality and unforgettable taste."
      />

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-border shadow-[0_40px_80px_-40px_rgba(255,79,154,0.5)]">
              <Image
                src="/images/about-hero.png"
                alt="A Tifes Bites chef preparing premium snacks in the kitchen"
                fill
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="left" className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Made with love
            </span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              From a home kitchen to your celebrations
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              Tifes Bites began with a simple belief: that the best food is made with love and shared
              with the people you care about. What started as small batches of golden chin chin for
              friends and family quickly blossomed into a full snack and catering brand.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Every recipe is crafted by hand using quality ingredients, and every order — big or
              small — is treated like it's for our own family. Today we're proud to be a trusted name
              for premium snacks, desserts and event catering.
            </p>
            <Link
              href="/services"
              className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore our services
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To deliver premium, freshly made snacks and catering that turn everyday moments and grand celebrations into unforgettable experiences.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To become the most loved and trusted homemade snack and catering brand, known everywhere for sweetness in every bite.",
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} direction={i === 0 ? "right" : "left"}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Core Values" title="What we stand for" />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title}>
              <div className="group h-full rounded-3xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-muted/40" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Journey" title="Milestones that shaped us" />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((item) => (
              <StaggerItem key={item.year}>
                <div className="relative h-full rounded-3xl border border-border bg-card p-7">
                  <span className="font-serif text-3xl font-bold text-gradient">{item.year}</span>
                  <h3 className="mt-4 font-serif text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Meet the Team"
          title="The people behind the sweetness"
          description="A small, passionate team dedicated to crafting every bite with care."
        />
        <Stagger className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
          {team.map((member) => (
            <StaggerItem key={member.name}>
              <div className="group overflow-hidden rounded-3xl border border-border bg-card text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-32px_rgba(255,79,154,0.5)]">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold">{member.name}</h3>
                  <p className="mt-1 text-sm text-primary">{member.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  )
}
