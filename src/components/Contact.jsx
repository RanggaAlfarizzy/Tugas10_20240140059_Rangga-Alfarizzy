import { useState } from 'react'
import { SectionHeader } from './About'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader tag="GET IN TOUCH" title="Contact Us" glyph="信" />

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <p className="text-white/70 leading-relaxed">
              For press, partnerships, or careers — reach out and our team will respond.
              Join millions of players exploring the worlds of Kuro Games.
            </p>
            <div className="space-y-3">
              {[
                ['Business', 'business@kurogames.example'],
                ['Press', 'press@kurogames.example'],
                ['Careers', 'jobs@kurogames.example'],
              ].map(([k, v]) => (
                <div key={k} className="panel rounded-sm p-4 flex items-center justify-between">
                  <span className="text-[10px] tracking-[0.3em] text-kuro-mist">{k.toUpperCase()}</span>
                  <span className="text-sm text-kuro-wuwa">{v}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {['YT', 'X', 'DC', 'BL'].map((s) => (
                <a key={s} href="#" className="w-10 h-10 rounded-sm border border-kuro-line flex items-center justify-center text-xs text-white/60 hover:border-kuro-wuwa hover:text-kuro-wuwa transition">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="panel rounded-md p-6 space-y-4">
            <div>
              <label className="text-[10px] tracking-[0.3em] text-kuro-mist">NAME</label>
              <input
                name="name" value={form.name} onChange={handle} required
                className="mt-1 w-full bg-kuro-black border border-kuro-line rounded-sm px-4 py-2.5 text-sm outline-none focus:border-kuro-wuwa transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.3em] text-kuro-mist">EMAIL</label>
              <input
                type="email" name="email" value={form.email} onChange={handle} required
                className="mt-1 w-full bg-kuro-black border border-kuro-line rounded-sm px-4 py-2.5 text-sm outline-none focus:border-kuro-wuwa transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.3em] text-kuro-mist">MESSAGE</label>
              <textarea
                name="message" value={form.message} onChange={handle} required rows={4}
                className="mt-1 w-full bg-kuro-black border border-kuro-line rounded-sm px-4 py-2.5 text-sm outline-none focus:border-kuro-wuwa transition resize-none"
                placeholder="Tell us more..."
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center">
              {sent ? '✓ MESSAGE SENT' : 'SEND MESSAGE →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
