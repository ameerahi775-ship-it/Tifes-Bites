import { Hero } from "@/components/home/hero"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { FeaturedSnacks } from "@/components/home/featured-snacks"
import { Statistics } from "@/components/home/statistics"
import { Testimonials } from "@/components/home/testimonials"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <FeaturedSnacks />
      <Statistics />
      <Testimonials />
      <CTA />
    </>
  )
}
