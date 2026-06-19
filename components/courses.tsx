import { BookOpen, Check, ArrowRight, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SCHOOL_COURSES, PROFICIENCY_COURSES, COURSE_FEATURES } from "@/components/site-data"

export function Courses() {
  return (
    <section id="courses" className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Courses</span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
            Courses designed for every learner
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Every course includes a clear overview, speaking practice, reading & writing skills, grammar training, and
            exam preparation support.
          </p>
        </div>

        {/* School courses */}
        <div className="mt-14">
          <div className="flex items-center gap-3">
            <GraduationCap className="size-6 text-primary" />
            <h3 className="font-serif text-2xl font-bold text-foreground">School German Courses</h3>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCHOOL_COURSES.map((c) => (
              <Card key={c.level} className="group flex flex-col gap-3 p-6 transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary/10 font-serif text-lg font-bold text-primary">
                    {c.level.replace("Class ", "")}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">School</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-foreground">German for {c.level}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.focus}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Proficiency courses */}
        <div className="mt-16">
          <div className="flex items-center gap-3">
            <BookOpen className="size-6 text-primary" />
            <h3 className="font-serif text-2xl font-bold text-foreground">German Proficiency Courses</h3>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {PROFICIENCY_COURSES.map((c) => (
              <Card key={c.level} className="flex flex-col gap-4 p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary font-serif text-lg font-bold text-primary-foreground">
                      {c.level}
                    </span>
                    <div>
                      <h4 className="font-serif text-xl font-bold text-foreground">{c.title}</h4>
                      <p className="text-sm text-muted-foreground">Level {c.level}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {c.duration}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {COURSE_FEATURES.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="size-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="mt-2 w-fit">
                  <a href="#contact">
                    Enroll in {c.level}
                    <ArrowRight className="size-4" />
                  </a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
