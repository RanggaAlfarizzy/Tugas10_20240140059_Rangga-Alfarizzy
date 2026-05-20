import { company } from '../data/company'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-kuro-black" />

      {/* Split ambient glow: PGR red left, WuWa cyan right */}
      <div className="absolute top-1/3 -left-32 w-[28rem] h-[28rem] rounded-full bg-kuro-pgr/20 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-[30rem] h-[30rem] rounded-full bg-kuro-wuwa/20 blur-[120px]" />

      <div className="absolute right-8 top-1/4 font-display text-[16rem] leading-none text-white/[0.03] select-none pointer-events-none">鸣</div>
      <div className="absolute left-8 bottom-10 font-display text-[12rem] leading-none text-white/[0.03] select-none pointer-events-none">战</div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full panel">
            <span className="w-2 h-2 rounded-full bg-kuro-wuwa animate-pulse" />
            <span className="text-xs tracking-[0.3em] text-kuro-mist">GAME DEVELOPER · PUBLISHER · EST. {company.founded}</span>
          </div>

          <h1 className="font-display text-6xl md:text-8xl leading-[0.95] tracking-tight">
            <span className="block text-white">KURO</span>
            <span className="block text-gradient-wuwa">GAMES</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl">
            {company.tagline}
          </p>

          <p className="text-white/55 max-w-2xl leading-relaxed">
            Creators of <span className="text-kuro-pgr font-medium">Punishing: Gray Raven</span> and{' '}
            <span className="text-kuro-wuwa font-medium">Wuthering Waves</span> — building cinematic,
            combat-driven worlds for players around the globe.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#games" className="btn-primary">EXPLORE GAMES →</a>
            <a href="#about" className="btn-ghost">ABOUT US</a>
          </div>
        </div>

        {/* Game preview chips */}
        <div className="mt-16 grid sm:grid-cols-2 gap-4 max-w-3xl animate-fade-in">
          <PreviewChip glyph="战" name="Punishing: Gray Raven" sub="Sci-Fi Action RPG · 2019" accent="pgr" />
          <PreviewChip glyph="鸣" name="Wuthering Waves" sub="Open-World Action · 2024" accent="wuwa" />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-kuro-mist text-xs tracking-[0.4em] animate-pulse">
        ↓ SCROLL
      </div>
    </section>
  )
}

function PreviewChip({ glyph, name, sub, accent }) {
  const ring = accent === 'pgr' ? 'border-kuro-pgr/50 text-kuro-pgr' : 'border-kuro-wuwa/50 text-kuro-wuwa'
  return (
    <a href="#games" className="panel rounded-md p-4 flex items-center gap-4 hover:bg-white/[0.03] transition group">
      <div className={`w-14 h-14 rounded-sm border ${ring} flex items-center justify-center font-display text-2xl shrink-0`}>
        {glyph}
      </div>
      <div className="min-w-0">
        <p className="font-display tracking-wide text-white truncate group-hover:text-white">{name}</p>
        <p className="text-xs text-kuro-mist">{sub}</p>
      </div>
      <span className="ml-auto text-kuro-mist group-hover:translate-x-1 transition">→</span>
    </a>
  )
}
