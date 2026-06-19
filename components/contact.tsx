"use client"

import { useState } from "react"
import { MapPin, Phone, MessageCircle, CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { INSTITUTE } from "@/components/site-data"

const COURSE_OPTIONS = [
  "German for Class 5",
  "German for Class 6",
  "German for Class 7",
  "German for Class 8",
  "German for Class 9",
  "German for Class 10",
  "A1 Beginner",
  "A2 Elementary",
  "B1 Intermediate",
  "B2 Upper Intermediate",
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [course, setCourse] = useState("")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") || "")
    const phone = String(data.get("phone") || "")
    const email = String(data.get("email") || "")
    const message = String(data.get("message") || "")

    const text = `Hello Sprachen! I'd like to enquire about admissions.%0A%0AName: ${encodeURIComponent(
      name,
    )}%0APhone: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(
      email,
    )}%0ACourse: ${encodeURIComponent(course)}%0AMessage: ${encodeURIComponent(message)}`

    window.open(`https://wa.me/${INSTITUTE.whatsapp}?text=${text}`, "_blank")
    setSubmitted(true)
    form.reset()
    setCourse("")
  }

  return (
    <section id="contact" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Contact & Admissions</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Start your German journey today
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Fill out the inquiry form and our team will get back to you, or reach us directly by call or WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
                <CheckCircle2 className="size-12 text-primary" />
                <h3 className="font-serif text-xl font-bold text-foreground">Thank you!</h3>
                <p className="max-w-sm text-muted-foreground">
                  Your inquiry has been prepared in WhatsApp. We&apos;ll get back to you shortly.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required placeholder="Your full name" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" required placeholder="+91 9XXXXXXXXX" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="course">Course Interested In</Label>
                  <Select value={course} onValueChange={setCourse}>
                    <SelectTrigger id="course">
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                      {COURSE_OPTIONS.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={4} placeholder="Tell us about your goals..." />
                </div>
                <Button type="submit" size="lg" className="mt-1">
                  <Send className="size-4" />
                  Submit Inquiry
                </Button>
              </form>
            )}
          </div>

          {/* Details + map */}
          <div className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-1">
              <a
                href={`tel:${INSTITUTE.phoneRaw}`}
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Call Us</p>
                  <p className="text-muted-foreground">{INSTITUTE.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`https://wa.me/${INSTITUTE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MessageCircle className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">WhatsApp</p>
                  <p className="text-muted-foreground">Chat with us instantly</p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Visit Us</p>
                  <p className="text-muted-foreground">{INSTITUTE.address}</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                title="Sprachen location map"
                src="https://www.google.com/maps?q=Sector+34+Rohini+Delhi&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
