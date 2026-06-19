import { GraduationCap, Users, Award } from "lucide-react"

const STATS = [
  { icon: GraduationCap, value: "Class 5–10", label: "School German Courses" },
  { icon: Award, value: "A1 – B2", label: "Proficiency Levels" },
  { icon: Users, value: "Small Batches", label: "Personalized Attention" },
]

export function Intro() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Willkommen</span>
        <h2 className="mt-3 text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
          Welcome to Sprachen, your trusted German language institute
        </h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          We offer German language training for school students from Class 5 to Class 10 and internationally recognized
          proficiency levels A1, A2, B1, and B2. Our experienced instructors help students develop strong communication,
          grammar, reading, writing, and speaking skills.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-5 px-4 sm:grid-cols-3 md:px-6">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <s.icon className="size-6" />
            </span>
            <p className="mt-4 font-serif text-xl font-bold text-foreground">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
