import { Reveal } from "@/components/motion/reveal"

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
      <div className="absolute inset-0 -z-10 bg-muted/50" />
      <div className="absolute -top-24 left-1/2 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {eyebrow}
          </span>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
