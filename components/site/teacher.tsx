import Image from 'next/image'

const CREDENTIALS = ['B.Sc. Physics', 'CTET Qualified', 'D.El.Ed.', '10 years teaching']

export function Teacher() {
  return (
    <section id="teacher" aria-labelledby="teacher-title" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-5 md:items-center md:gap-14">
        <div className="relative mx-auto w-full max-w-sm md:col-span-2">
          <div className="relative aspect-[4/5] -rotate-2 overflow-hidden rounded-3xl border-8 border-card shadow-xl">
            <Image src="/images/about.jpg" alt="Vikash Sir, founder and educator at EducationAdda" fill sizes="(min-width: 768px) 35vw, 90vw" className="object-cover" />
          </div>
          <p className="absolute -bottom-4 -right-2 rotate-3 rounded-xl bg-accent px-4 py-2 font-heading text-lg font-bold text-accent-foreground shadow-md">
            Vikash Sir
          </p>
        </div>

        <div className="flex flex-col gap-6 md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Founder & educator</p>
          <h2 id="teacher-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            From learning basics to achieving excellence.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Vikash Sir is the founder and lead educator of EducationAdda, bringing 10 years of valuable teaching
            experience to the field of education. He holds a B.Sc. degree in Physics, is CTET Qualified, and has
            completed D.El.Ed. With a strong passion for teaching and a commitment to academic excellence, he aims to
            provide quality education to students from Classes 8th to 12th.
          </p>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            His teaching approach focuses on building strong concepts, simplifying difficult topics, and helping
            students develop confidence in their studies. Under his guidance, EducationAdda strives to create a
            supportive learning environment where every student gets the opportunity to learn, grow, and succeed.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Qualifications">
            {CREDENTIALS.map((c) => (
              <li key={c} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-bold">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
