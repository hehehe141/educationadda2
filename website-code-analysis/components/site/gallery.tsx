import Image from 'next/image'

const PHOTOS = [
  { src: '/images/gallery-1.jpg', alt: 'Smart classroom at EducationAdda', className: 'md:col-span-2 md:row-span-2' },
  { src: '/images/gallery-2.jpg', alt: 'Science practical session', className: '' },
  { src: '/images/gallery-3.jpg', alt: 'Library and self-study space', className: '' },
]

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 md:pb-24">
      <div className="flex flex-col gap-3 md:max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Inside EducationAdda</p>
        <h2 id="gallery-title" className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
          Explore. Learn. Achieve.
        </h2>
        <p className="leading-relaxed text-muted-foreground text-pretty">
          Smart classrooms, subject-wise practical facilities and a dedicated library — an environment that supports
          learning, curiosity and academic growth.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-2">
        {PHOTOS.map((p, i) => (
          <div key={p.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 aspect-[16/10] md:aspect-auto' : 'aspect-square'} ${p.className}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  )
}
