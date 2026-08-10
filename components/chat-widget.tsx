"use client"

import { Bot, MessageCircle, Send, X } from "lucide-react"
import { FormEvent, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type ChatMessage = {
  role: "assistant" | "user"
  text: string
}

const welcomeMessage = "Hi! I'm the Tifes Bites assistant. Ask me about our snacks, prices, delivery, catering, or how to place an order."

const quickQuestions = ["What do you offer?", "Do you deliver?", "How do I get a quote?"]

function getReply(question: string) {
  const query = question.toLowerCase()

  if (/(hello|hi|hey|good morning|good afternoon|good evening)/.test(query)) {
    return "Hello! How can I help with your Tifes Bites order today?"
  }
  if (/(menu|offer|product|snack|chin chin|doughnut|meat pie|puff puff|cake)/.test(query)) {
    return "We offer chin chin, small chops, doughnuts, meat pies, puff puff, custom cakes, desserts and pastries. You can see the full range and starting prices on our Services page."
  }
  if (/(price|cost|how much|rate|pricing)/.test(query)) {
    return "Starting prices include chin chin from ₦2,500, small chops from ₦5,000, pastries from ₦3,000, custom snack packs from ₦4,000, and cakes from ₦15,000. Catering is quoted based on your event details."
  }
  if (/(deliver|delivery|location|where|lagos|nationwide)/.test(query)) {
    return "Yes. We offer delivery across Lagos and nationwide dispatch for select packaged items, including chin chin and snack packs. Share your location when you contact us so we can confirm delivery options."
  }
  if (/(cater|event|wedding|birthday|corporate|party|guest)/.test(query)) {
    return "We cater for birthdays, weddings, corporate events and parties. Small-chops platters can serve 10–200 guests. For an accurate quote, please share your event date, guest count and menu preferences."
  }
  if (/(quote|order|book|booking|advance|notice)/.test(query)) {
    return "For catering, please book 1–2 weeks ahead. Smaller snack orders usually need 48 hours' notice. You can request a quote on our Contact page, WhatsApp us, or call +234 901 792 0575."
  }
  if (/(custom|customise|customize|flavour|flavor|packag|diet|allerg)/.test(query)) {
    return "Yes—many orders can be customised, including flavours, spice levels and branded gift packaging. Let us know any dietary requirements when ordering and we'll advise on the best options."
  }
  if (/(contact|phone|email|whatsapp|speak|human)/.test(query)) {
    return "You can call +234 901 792 0575, email ameerahi775@gmail.com, or message us on WhatsApp. We're available Monday–Saturday, 9am–8pm."
  }

  return "I can help with our menu, prices, delivery, catering, custom orders and contact details. For a specific order question, please WhatsApp us and the Tifes Bites team will be happy to help."
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([{ role: "assistant", text: welcomeMessage }])
  const inputRef = useRef<HTMLInputElement>(null)

  function sendMessage(message: string) {
    const trimmed = message.trim()
    if (!trimmed) return

    setMessages((current) => [
      ...current,
      { role: "user", text: trimmed },
      { role: "assistant", text: getReply(trimmed) },
    ])
    setInput("")
    window.setTimeout(() => inputRef.current?.focus(), 0)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      {isOpen && (
        <section
          aria-label="Chat with Tifes Bites"
          className="mb-4 flex h-[min(34rem,calc(100vh-8rem))] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-[0_24px_80px_-20px_rgba(0,0,0,0.35)]"
        >
          <header className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
                <Bot className="size-5" />
              </span>
              <div>
                <p className="font-semibold">Tifes Bites Assistant</p>
                <p className="text-xs text-primary-foreground/80">Usually replies instantly</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="rounded-full p-2 hover:bg-white/15">
              <X className="size-5" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  message.role === "assistant"
                    ? "rounded-tl-sm bg-muted text-foreground"
                    : "ml-auto rounded-tr-sm bg-primary text-primary-foreground",
                )}
              >
                {message.text}
              </p>
            ))}
          </div>

          <div className="border-t border-border p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickQuestions.map((question) => (
                <button key={question} type="button" onClick={() => sendMessage(question)} className="rounded-full border border-primary/25 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10">
                  {question}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type your question..." className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <button type="submit" aria-label="Send message" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105">
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </section>
      )}

      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close chat" : "Open chat"} className="ml-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_18px_40px_-12px_var(--primary)] transition-transform hover:scale-105">
        {isOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </div>
  )
}
