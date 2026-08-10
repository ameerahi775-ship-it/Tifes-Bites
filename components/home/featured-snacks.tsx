import { SectionHeading } from "@/components/section-heading"
import { ProductCard } from "@/components/product-card"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { products } from "@/lib/data"

export function FeaturedSnacks() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-muted/40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Snacks"
          title="Our most-loved bites"
          description="A handpicked selection of the treats our customers can't stop ordering. Freshly made, beautifully packaged."
        />

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <StaggerItem key={product.name} className="h-full">
              <ProductCard {...product} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
