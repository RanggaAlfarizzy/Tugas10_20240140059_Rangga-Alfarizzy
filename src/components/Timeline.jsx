import { timeline } from '../data/company'
import { SectionHeader } from './About'

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-28 px-6 bg-gradient-to-b from-kuro-black via-kuro-panel/40 to-kuro-black">
      <div className="max-w-4xl mx-auto">
        <SectionHeader tag="MILESTONES" title="Our Journey" glyph="史" />

        <div className="mt-14 relative">
          {/* vertical line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-kuro-wuwa via-kuro-line to-kuro-pgr" />

          <div className="space-y-8">
            {timeline.map((t) => (
              <div key={t.year} className="relative pl-10 group">
                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-kuro-wuwa bg-kuro-black group-hover:bg-kuro-wuwa transition" />
                <p className="font-display text-2xl tracking-wide text-gradient-wuwa">{t.year}</p>
                <p className="text-white/70 mt-1">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
