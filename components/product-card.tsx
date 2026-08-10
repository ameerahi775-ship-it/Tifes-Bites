import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function ProductCard({
  name,
  description,
  image,
  price,
}: {
  name: string
  description: string
  image: string
  price?: string
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-[0_36px_70px_-32px_rgba(255,79,154,0.5)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {price && (
          <span className="glass absolute left-4 top-4 rounded-full border border-white/40 px-3 py-1 text-xs font-semibold text-foreground">
            {price}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold">{name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
        <Link
          href="/contact"
          className="mt-5 inline-flex items-center justify-between gap-2 rounded-full bg-muted px-5 py-3 text-sm font-semibold text-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
        >
          Order Now
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </div>
    </article>
  )
}
