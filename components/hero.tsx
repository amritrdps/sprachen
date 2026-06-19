import Image from "next/image"
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { INSTITUTE } from "@/components/site-data"

const HIGHLIGHTS = ["Class 5–10 School German", "A1 · A2 · B1 · B2 Levels", "Certified Trainers"]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-secondary/40 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            German Classes in Rohini, Delhi
          </span>
          <h1 className="mt-5 text-balance font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Learn German with Confidence
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            German Language Courses for School Students and Language Learners. Build strong speaking, grammar, reading,
            and writing skills with experienced trainers.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-foreground">
                <CheckCircle2 className="size-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#contact">
                Enroll Now
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`tel:${INSTITUTE.phoneRaw}`}>
                <Phone className="size-4" />
                Call Us
              </a>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/hero-classroom.png"
              alt="Students learning German in a bright classroom at Sprachen institute"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-card px-5 py-4 shadow-lg sm:block">
            <p className="font-serif text-3xl font-bold text-primary">10+</p>
            <p className="text-sm text-muted-foreground">Levels & Classes Offered</p>
          </div>
        </div>
      </div>
    </section>
  )
}
