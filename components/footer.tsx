"use client"

import { Mail, MapPin, Phone, Send } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/social-icons"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
]

const serviceLinks = [
  "Premium Chin Chin",
  "Small Chops",
  "Birthday Catering",
  "Wedding Catering",
  "Corporate Events",
  "Custom Snack Packs",
]

const socials = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/tifesbites?/ighsh=bja5MW5hZ29mdWgy&utm_source=qr" },
  { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
  { icon: WhatsAppIcon, label: "WhatsApp", href: "https://wa.me/2349017920575" },
  { icon: TikTokIcon, label: "TikTok", href: "www.tiktok.com/@tifesbite_barigalagoss" },
]

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <span className="font-serif text-lg font-bold">T</span>
              </span>
              <span className="font-serif text-xl font-bold">Tifes Bites</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-secondary-foreground/60">
              Premium homemade snacks and catering crafted with love, quality ingredients, and
              unforgettable taste.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-secondary-foreground/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <Link
                    href="/services"
                    className="text-secondary-foreground/60 transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold">Stay Sweet</h3>
            <p className="mt-5 text-sm text-secondary-foreground/60">
              Subscribe for new flavours, offers, and catering inspiration.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (email) setSubscribed(true)
              }}
              className="mt-4 flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5 pl-4"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-secondary-foreground placeholder:text-secondary-foreground/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="size-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-3 text-xs font-medium text-primary">Thanks for subscribing!</p>
            )}

            <ul className="mt-6 space-y-3 text-sm text-secondary-foreground/60">
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 text-primary" /> +234 9017920575
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 text-primary" /> ameerahi775@gmail.com
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="size-4 text-primary" /> Lagos, Nigeria
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-secondary-foreground/50">
          Tifes Bites © 2026. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
