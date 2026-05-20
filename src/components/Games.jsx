import { games } from '../data/company'
import { SectionHeader } from './About'

export default function Games() {
  return (
    <section id="games" className="relative py-28 px-6 bg-gradient-to-b from-kuro-black via-kuro-panel/40 to-kuro-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="OUR TITLES" title="Games We Build" glyph="戏" />

        <div className="mt-14 space-y-8">
          {games.map((g, i) => (
            <GameCard key={g.id} game={g} reverse={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function GameCard({ game, reverse }) {
  const isPgr = game.accent === 'pgr'
  const accentText = isPgr ? 'text-kuro-pgr' : 'text-kuro-wuwa'
  const accentBorder = isPgr ? 'border-kuro-pgr/40' : 'border-kuro-wuwa/40'
  const glow = isPgr ? 'glow-pgr' : 'glow-wuwa'
  const titleGrad = isPgr ? 'text-gradient-pgr' : 'text-gradient-wuwa'
  const bgGrad = isPgr
    ? 'from-kuro-pgr/30 via-kuro-panel to-kuro-black'
    : 'from-kuro-wuwa/30 via-kuro-panel to-kuro-black'

  return (
    <div className={`panel rounded-lg overflow-hidden grid lg:grid-cols-2 ${glow}`}>
      {/* Visual */}
      <div className={`relative min-h-[260px] bg-gradient-to-br ${bgGrad} ${reverse ? 'lg:order-2' : ''}`}>
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute inset-x-0 h-24 bg-gradient-to-b from-white/10 to-transparent animate-scan`} />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[12rem] text-white/15 select-none">{game.glyph}</span>
        </div>
        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span className={`text-[10px] tracking-[0.3em] px-3 py-1 rounded-full border ${accentBorder} ${accentText}`}>
            {game.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-8 lg:p-10 flex flex-col justify-center ${reverse ? 'lg:order-1' : ''}`}>
        <p className={`text-[10px] tracking-[0.35em] ${accentText} mb-3`}>{game.genre.toUpperCase()}</p>
        <h3 className={`font-display text-3xl md:text-4xl tracking-tight ${titleGrad}`}>{game.title}</h3>
        <p className="text-sm text-kuro-mist mt-1">{game.cn}</p>

        <p className="text-white/70 leading-relaxed mt-5">{game.desc}</p>

        <div className="flex flex-wrap gap-2 mt-6">
          {game.tags.map((t) => (
            <span key={t} className="text-xs px-3 py-1 rounded-full border border-kuro-line text-white/60">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3 mt-7">
          <button className={`btn-primary ${isPgr ? '!bg-none !bg-kuro-pgr !text-white hover:!shadow-[0_0_30px_rgba(227,59,59,0.45)]' : ''}`}>
            LEARN MORE →
          </button>
          <button className="btn-ghost">TRAILER</button>
        </div>
      </div>
    </div>
  )
}
