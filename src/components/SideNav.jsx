import { useEffect, useState } from 'react'

export default function SideNav({ sections }) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <aside className="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex xl:left-6">
      {sections.map(({ id, label }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 text-left"
          >
            <span
              className={`h-3 w-3 shrink-0 transition-colors ${
                isActive ? 'bg-[#D93A44]' : 'bg-white/30 group-hover:bg-white/70'
              }`}
            />
            <span
              className={`whitespace-nowrap font-akshar text-[15px] font-bold leading-none transition-colors ${
                isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'
              }`}
            >
              {label}
            </span>
          </button>
        )
      })}
    </aside>
  )
}
