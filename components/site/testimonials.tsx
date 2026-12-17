import Image from 'next/image'

const REVIEWS = [
  {
    name: 'Naitik Tiwari',
    cls: 'Class 10th student',
    image: '/images/testimonial-1.jpg',
    text: 'The teachers explain every topic in a simple way, making even difficult chapters easier to understand. Regular classes and doubt-clearing sessions have helped me improve my understanding of subjects.',
  },
  {
    name: 'Aakash Kumar',
    cls: 'Class 12th student',
    image: '/images/testimonial-2.jpg',
    text: 'The smart classes and practical facilities make learning more interesting. I especially like the way Physics and Chemistry concepts are explained with practical examples.',
  },
  {
    name: 'Nitin Kumar',
    cls: 'Class 11th student',
    image: '/images/testimonial-3.jpg',
    text: 'Teachers explain concepts clearly, and the library facility is a great advantage for self-study and revision. A peaceful place to study after classes helps me stay focused.',
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="reviews-title" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:py-24">
      <div className="flex flex-col gap-3 md:max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Student voices</p>
        <h2 id="reviews-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
          From classroom lessons to board goals.
        </h2>
      </div>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {REVIEWS.map((r) => (
          <li key={r.name} className="flex w-[85%] shrink-0 snap-center flex-col gap-6 rounded-3xl border border-border bg-card p-6 md:w-auto">
            <p className="font-heading text-6xl font-extrabold leading-none text-accent" aria-hidden="true">
              {'\u201C'}
            </p>
            <blockquote className="-mt-6 flex-1 leading-relaxed text-pretty">{r.text}</blockquote>
            <div className="flex items-center gap-3 border-t border-border pt-4">
              <Image src={r.image} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="font-bold">{r.name}</span>
                <span className="text-sm text-muted-foreground">{r.cls}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
