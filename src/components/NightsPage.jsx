import { useState } from 'react'
import SideNav from './SideNav'
import { NIGHTS } from '../data/nightsData'

function Detail({ label, value }) {
  return (
    <div className="font-akshar text-[17px] sm:text-[20px]">
      <span className="font-bold text-white">{label}: </span>
      <span className="text-white/70">{value}</span>
    </div>
  )
}

function NightBlock({ night, onOpen }) {
  const hasPhotos = night.photos.length > 0
  const { game } = night
  return (
    <article id={`night-${night.number}`} className="scroll-mt-8 flex flex-col gap-6 bg-white/[0.05] p-3 sm:gap-8 sm:p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-[380px_1fr] md:items-center md:gap-12">
        {night.poster && (
          <div className="mx-auto w-full max-w-[320px] bg-[#0d0d0d] md:mx-0 md:max-w-[380px] shadow-[0_8px_0_#651014]">
            <img
              src={night.poster}
              alt={`Spindown Nights ${night.number}${game ? `: ${game.name}` : ''}`}
              className="block aspect-[2/3] w-full object-cover"
              draggable={false}
            />
          </div>
        )}

        <div className="flex flex-col gap-4 sm:gap-5">
          <div>
            <h2 className="font-akshar text-[26px] font-bold leading-none text-white md:text-[34px]">
              Night {night.number}
            </h2>
            <p className="mt-1 font-akshar text-[16px] text-white/60 sm:text-[18px]">{night.date}</p>
          </div>

          {game ? (
            <>
              <h3 className="font-akshar text-[34px] font-bold leading-none text-white sm:text-[44px] md:text-[60px]">{game.name}</h3>
              <div className="flex flex-wrap gap-2">
                {game.genres.map((g) => (
                  <span key={g} className="bg-[#D93A44] px-3 py-1 font-akshar text-[14px] sm:px-4 sm:text-[16px] font-bold text-white">
                    {g}
                  </span>
                ))}
              </div>
              <p className="font-akshar text-[17px] leading-snug text-white/75 sm:text-[20px]">{game.description}</p>
            </>
          ) : (
            <>
              <p className="font-akshar text-[16px] font-bold uppercase tracking-[0.18em] text-[#60BAFF]">
                Coming up
              </p>
              <h3 className="font-akshar text-[34px] font-bold leading-none text-white sm:text-[44px] md:text-[60px]">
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
              className="self-start py-2 font-akshar text-[18px] font-bold text-[#60BAFF] underline transition-opacity hover:opacity-70"
            >
              View on Steam ↗
            </a>
          )}
        </div>
      </div>

      {hasPhotos && (
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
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
    <main className="min-h-screen bg-[#1a1a1a] px-3 py-8 sm:px-6 md:px-10 md:py-20">
      <SideNav sections={NIGHTS.map((n) => ({ id: `night-${n.number}`, label: `Night ${n.number}` }))} />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:gap-14">
        <header className="flex flex-col items-center gap-4">
          <h1 className="w-full">
            <img
              src="/nights/logo.png"
              alt="Spindown Nights"
              className="mx-auto block w-full select-none sm:w-[min(1100px,96vw)]"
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
          <button
            type="button"
            aria-label="Close"
            className="absolute right-3 top-3 h-11 w-11 bg-white/10 text-2xl leading-none text-white"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <img src={lightbox} alt="" className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </main>
  )
}
