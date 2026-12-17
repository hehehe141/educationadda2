import { BookOpen, FlaskConical, Lightbulb, MonitorPlay, Target, Library } from 'lucide-react'

const ITEMS = [
  { icon: Lightbulb, title: 'Clear concept learning', text: 'Every subject made easy to understand through clear explanations and concept-based teaching.' },
  { icon: FlaskConical, title: 'Science practicals', text: 'Hands-on experiments and demonstrations in Physics, Chemistry and other applicable subjects.' },
  { icon: MonitorPlay, title: 'Smart classroom', text: 'Smartboard-equipped classrooms make lessons interactive through digital learning.' },
  { icon: Library, title: 'Library for self-study', text: 'An attached, peaceful library to revise lessons and prepare for exams after class.' },
  { icon: Target, title: 'Regular tests', text: 'Chapter tests, PYQs and mock exams with performance analysis to track progress.' },
  { icon: BookOpen, title: 'Expert guidance', text: 'Dedicated teaching that builds knowledge, confidence and academic performance.' },
]

export function Facilities() {
  return (
    <section id="facilities" aria-labelledby="facilities-title" className="border-y border-border bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:py-24">
        <div className="flex flex-col gap-3 md:max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Why EducationAdda</p>
          <h2 id="facilities-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Learn better. Achieve more.
          </h2>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3 bg-card p-6 md:p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
