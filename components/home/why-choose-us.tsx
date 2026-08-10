import { Leaf, HandHeart, Truck, Gem } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Stagger, StaggerItem } from "@/components/motion/reveal"

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    description: "We source only the finest, freshest ingredients for every single bite.",
  },
  {
    icon: HandHeart,
    title: "Handcrafted Daily",
    description: "Each treat is lovingly made by hand, fresh every day — never mass produced.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Reliable, prompt delivery that gets your order to you warm and on time.",
  },
  {
    icon: Gem,
    title: "Affordable Luxury",
    description: "Premium quality and elegant presentation at prices that make sense.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Why Choose Us"
        title="Crafted with care, served with love"
        description="From kitchen to celebration, every detail is designed to delight. Here's what makes Tifes Bites different."
      />

      <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <StaggerItem key={title}>
            <div className="group h-full rounded-3xl border border-border bg-card p-7 shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_60px_-30px_rgba(255,79,154,0.45)]">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-6 font-serif text-xl font-semibold">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
