import Image from "next/image"
import { Check } from "lucide-react"

const POINTS = [
  "Structured courses with practical learning methods",
  "Focus on real communication and confidence",
  "Career-oriented and exam-focused training",
]

export function About() {
  return (
    <section id="about" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-14">
        <div className="relative order-last lg:order-first">
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src="/about-teaching.png"
              alt="A German teacher guiding students at Sprachen institute"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">About Us</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Helping students master German, the right way
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Sprachen is dedicated to helping students and professionals master the German language through structured
            courses and practical learning methods. Our goal is to make German learning enjoyable, effective, and
            career-oriented.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-4" />
                </span>
                <span className="text-foreground">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
