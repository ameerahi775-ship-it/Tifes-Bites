"use client"

import { CheckCircle2, Send } from "lucide-react"
import { useState } from "react"

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "+234 000 000 0000" },
  { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
] as const

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-primary/30 bg-primary/5 p-12 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="font-serif text-2xl font-semibold">Message sent!</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thank you for reaching out to Tifes Bites. We&apos;ll get back to you very soon.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="rounded-3xl border border-border bg-card p-6 shadow-[0_30px_70px_-40px_rgba(255,79,154,0.4)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="flex flex-col gap-2">
            <label htmlFor={field.name} className="text-sm font-medium">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required
              placeholder={field.placeholder}
              className="rounded-xl border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your order or event..."
          className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-[0_18px_40px_-14px_var(--primary)] transition-all duration-300 hover:-translate-y-0.5"
      >
        Send Message
        <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </form>
  )
}
