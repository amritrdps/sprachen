import { Award, Users, Sparkles, MessageCircle, Clock, UserCheck, Smile, FileCheck } from "lucide-react"
import { WHY_US } from "@/components/site-data"

const ICONS = [Award, Users, Sparkles, MessageCircle, Clock, UserCheck, Smile, FileCheck]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Why Choose Us</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            A better way to learn German
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Everything we do is built around helping you learn effectively, speak confidently, and enjoy the journey.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
