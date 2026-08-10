"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "How far in advance should I place a catering order?",
    a: "For events, we recommend booking at least 1–2 weeks ahead so we can plan menus and quantities perfectly. For smaller snack orders, 48 hours' notice is usually enough.",
  },
  {
    q: "Do you deliver, and where?",
    a: "Yes! We offer fast, reliable delivery across the city and nationwide dispatch for select packaged items like chin chin and snack packs.",
  },
  {
    q: "Can I customise flavours and packaging?",
    a: "Absolutely. From spice levels to branded gift packaging for corporate hampers, we love tailoring orders to your taste and occasion.",
  },
  {
    q: "Do you cater to dietary requirements?",
    a: "We can accommodate many preferences. Just let us know your requirements when ordering and we'll advise on the best options.",
  },
  {
    q: "How do I get a quote for a large event?",
    a: "Head to our Contact page and send us the details — guest count, date and preferences. We'll get back to you with a tailored quote quickly.",
  },
]

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="mx-auto mt-12 max-w-3xl">
      <div className="flex flex-col gap-3">
        {faqs.map((faq, i) => {
          const active = open === i
          return (
            <div
              key={faq.q}
              className={cn(
                "overflow-hidden rounded-2xl border bg-card transition-colors",
                active ? "border-primary/40" : "border-border",
              )}
            >
              <button
                type="button"
                onClick={() => setOpen(active ? null : i)}
                aria-expanded={active}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium"
              >
                {faq.q}
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                    active ? "rotate-45 bg-primary text-primary-foreground" : "bg-muted text-foreground",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}
