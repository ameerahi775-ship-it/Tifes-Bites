import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Reveal } from "@/components/motion/reveal"

export function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal direction="scale">
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,var(--primary),#ff8ec1_55%,var(--accent))]" />
          <div className="absolute -left-16 -top-16 -z-10 size-64 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute -bottom-20 -right-10 -z-10 size-72 rounded-full bg-white/10 blur-3xl" />

          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-bold text-balance text-white sm:text-5xl">
            Ready to Experience Sweetness in Every Bite?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-white/85">
            Place your order today and let Tifes Bites bring premium flavour and effortless elegance
            to your next moment.
          </p>
          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 font-semibold text-secondary-foreground shadow-xl transition-all duration-300 hover:-translate-y-0.5"
          >
            Place an Order
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
