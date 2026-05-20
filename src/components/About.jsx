import { company, stats } from '../data/company'

export function SectionHeader({ tag, title, glyph }) {
  return (
    <div className="flex items-end justify-between flex-wrap gap-4">
      <div>
        <p className="text-[10px] tracking-[0.4em] text-kuro-wuwa mb-2">◆ {tag}</p>
        <h2 className="font-display text-4xl md:text-5xl tracking-tight text-white">{title}</h2>
      </div>
      {glyph && <div className="font-display text-7xl text-white/5 leading-none select-none">{glyph}</div>}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="WHO WE ARE" title="About Kuro Games" glyph="社" />

        <div className="mt-14 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-white/75 leading-relaxed font-light">{company.intro}</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Headquarters', company.hq],
                ['Founded', company.founded],
                ['Focus', 'Action Games'],
                ['Reach', 'Global'],
              ].map(([k, v]) => (
                <div key={k} className="panel rounded-sm p-4 border-l-2 border-kuro-wuwa/60">
                  <p className="text-[10px] tracking-[0.3em] text-kuro-mist mb-1">{k.toUpperCase()}</p>
                  <p className="font-display tracking-wide text-white">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="panel rounded-md p-6 text-center hover:border-kuro-wuwa/40 transition">
                <p className="font-display text-4xl md:text-5xl text-gradient-wuwa">{s.value}</p>
                <p className="text-sm text-white/70 mt-2">{s.label}</p>
                <p className="text-[10px] tracking-[0.2em] text-kuro-mist mt-1">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
