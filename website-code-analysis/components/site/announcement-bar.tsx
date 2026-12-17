export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-accent text-accent-foreground">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-sm font-semibold leading-relaxed text-pretty">
        {text}
      </p>
    </div>
  )
}
