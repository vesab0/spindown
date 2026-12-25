export default function NightsSection() {
  return (
    <section className="bg-[#60BAFF] px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 md:gap-12">
        <h2>
          <img
            src="/nights/logo.png"
            alt="Spindown Nights"
            className="mx-auto w-[min(640px,90vw)] select-none"
            draggable={false}
          />
        </h2>

        <div className="flex w-full flex-col items-center gap-8 lg:flex-row lg:gap-12">
          <video
            className="w-full lg:w-[65%]"
            src="/nights/spindown-nights-teaser.mp4"
            poster="/nights/poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
          />

          <div className="flex flex-1 flex-col gap-6">
            <p className="font-akshar text-[24px] font-bold leading-relaxed text-white">
              A new series of game nights where the community gets together to play, share and talk games. We believe that some games are meant to be enjoyed with others.
            </p>
            <p className="font-akshar text-[20px] leading-tight text-white md:text-[22px]">
              Learn about each night {' '}
              <a href="#nights" className="font-bold text-[#D93A44] underline transition-opacity hover:opacity-70">
                here
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
