import { Plus } from 'lucide-react'

const FAQS = [
  { q: 'Which classes are available at EducationAdda?', a: 'EducationAdda offers coaching for students from Class 8th to Class 12th. Students can choose their respective classes according to their academic requirements.' },
  { q: 'Which boards do you teach?', a: 'We provide education for both CBSE and Bihar Board students, with English Medium instruction to help students understand their subjects effectively.' },
  { q: 'Does EducationAdda provide Science practical classes?', a: 'Yes! Science practical facilities are available. Practical sessions in subjects like Physics and Chemistry help students understand scientific concepts through hands-on learning.' },
  { q: 'Is there a library facility for students?', a: 'Yes, EducationAdda has an attached library where students can spend extra time studying, revising lessons and preparing for their examinations in a focused environment.' },
  { q: 'Do you provide online classes?', a: 'EducationAdda primarily focuses on offline classroom coaching. Online educational content and learning videos are also available through our YouTube channel.' },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-5 md:py-24">
        <div className="flex flex-col gap-3 md:col-span-2">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">FAQs</p>
          <h2 id="faq-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Everything you need to know.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Questions about classes, facilities or admissions? Find quick answers here.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:col-span-3">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-2xl border border-border bg-card px-5 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
