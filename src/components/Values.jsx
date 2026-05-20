import { values } from '../data/company'
import { SectionHeader } from './About'

export default function Values() {
  return (
    <section id="values" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader tag="WHAT DRIVES US" title="Studio Values" glyph="志" />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="panel rounded-md p-6 hover:bg-white/[0.03] hover:border-kuro-wuwa/40 transition group">
              <div className="w-12 h-12 rounded-sm border border-kuro-wuwa/40 flex items-center justify-center text-2xl text-kuro-wuwa group-hover:scale-110 transition">
                {v.icon}
              </div>
              <p className="font-display text-xl tracking-wide text-white mt-5">{v.title}</p>
              <p className="text-sm text-white/55 leading-relaxed mt-2">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
