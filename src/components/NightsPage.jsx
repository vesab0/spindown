import { useState } from 'react'
import SideNav from './SideNav'
import { NIGHTS } from '../data/nightsData'

function Detail({ label, value }) {
  return (
    <div className="font-akshar text-[20px]">
      <span className="font-bold text-white">{label}: </span>
      <span className="text-white/70">{value}</span>
    </div>
  )
}

function NightBlock({ night, onOpen }) {
  const hasPhotos = night.photos.length > 0
  const { game } = night
  return (
    <article id={`night-${night.number}`} className="scroll-mt-8 flex flex-col gap-8 bg-white/[0.05] p-4 sm:p-6 md:p-8">
      <div className="grid gap-8 md:grid-cols-[380px_1fr] md:items-center md:gap-12">
        {night.poster && (
          <div className="w-full max-w-[380px] bg-[#0d0d0d] shadow-[0_8px_0_#651014]">
            <img
              src={night.poster}
              alt={`Spindown Nights ${night.number}${game ? `: ${game.name}` : ''}`}
              className="block aspect-[2/3] w-full object-cover"
              draggable={false}
            />
          </div>
        )}

        <div className="flex flex-col gap-5">
          <div>
            <h2 className="font-akshar text-[28px] font-bold leading-none text-white md:text-[34px]">
              Night {night.number}
            </h2>
            <p className="mt-1 font-akshar text-[18px] text-white/60">{night.date}</p>
          </div>

          {game ? (
            <>
              <p className="font-akshar text-[16px] font-bold uppercase tracking-[0.18em] text-[#60BAFF]">
                  
              </p>
              <h3 className="font-akshar text-[44px] font-bold leading-none text-white md:text-[60px]">{game.name}</h3>
              <div className="flex flex-wrap gap-2">
                {game.genres.map((g) => (
                  <span key={g} className="bg-[#D93A44] px-4 py-1 font-akshar text-[16px] font-bold text-white">
                    {g}
                  </span>
                ))}
              </div>
              <p className="font-akshar text-[20px] leading-snug text-white/75">{game.description}</p>
            </>
          ) : (
            <>
              <p className="font-akshar text-[16px] font-bold uppercase tracking-[0.18em] text-[#60BAFF]">
                Coming up
              </p>
              <h3 className="font-akshar text-[44px] font-bold leading-none text-white md:text-[60px]">
                Game to be announced
              </h3>
            </>
          )}

          <div className="flex flex-col gap-1">
            <Detail label="Time" value={night.time} />
            <Detail label="Venue" value={night.venue} />
          </div>

          {game?.steam && (
            <a
              href={game.steam}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start font-akshar text-[18px] font-bold text-[#60BAFF] underline transition-opacity hover:opacity-70"
            >
              View on Steam ↗
            </a>
          )}
        </div>
      </div>

      {hasPhotos && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {night.photos.map((src) => (
            <button key={src} type="button" onClick={() => onOpen(src)} className="aspect-[4/3] overflow-hidden bg-black">
              <img
                src={src}
                alt={`Night ${night.number} photo`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}
    </article>
  )
}

export default function NightsPage() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <main className="min-h-screen bg-[#1a1a1a] px-6 py-12 md:px-10 md:py-20">
      <SideNav sections={NIGHTS.map((n) => ({ id: `night-${n.number}`, label: `Night ${n.number}` }))} />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:gap-14">
        <header className="flex flex-col items-center gap-4">
          <h1>
            <img
              src="/nights/logo.png"
              alt="Spindown Nights"
              className="mx-auto w-[min(1100px,96vw)] select-none"
              draggable={false}
            />
          </h1>
        </header>

        {NIGHTS.map((night) => (
          <NightBlock key={night.number} night={night} onOpen={setLightbox} />
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <img src={lightbox} alt="" className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </main>
  )
}
