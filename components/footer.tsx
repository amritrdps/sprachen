import { MapPin, Phone } from "lucide-react"
import { INSTITUTE, NAV_LINKS } from "@/components/site-data"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-serif text-lg font-bold text-primary-foreground">
              S
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold text-foreground">{INSTITUTE.name}</span>
              <span className="text-[11px] font-medium text-muted-foreground">{INSTITUTE.tagline}</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            German language training for school students and proficiency learners in Rohini, Delhi.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-base font-bold text-foreground">Quick Links</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base font-bold text-foreground">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{INSTITUTE.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-primary" />
              <a href={`tel:${INSTITUTE.phoneRaw}`} className="transition-colors hover:text-primary">
                {INSTITUTE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-sm text-muted-foreground md:px-6">
          Copyright &copy; 2026 {INSTITUTE.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
