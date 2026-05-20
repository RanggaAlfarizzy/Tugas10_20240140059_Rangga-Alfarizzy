export default function Footer() {
  return (
    <footer className="relative border-t border-kuro-line py-10 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6 items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-kuro-panel border border-kuro-wuwa/60 flex items-center justify-center text-kuro-wuwa font-display text-xl">
            K
          </div>
          <div>
            <p className="font-display tracking-[0.2em] text-white">KURO GAMES</p>
            <p className="text-[10px] tracking-[0.3em] text-kuro-mist">库洛游戏</p>
          </div>
        </div>

        <p className="text-center text-xs text-kuro-mist tracking-widest">
          ◆ FAN-MADE COMPANY PROFILE · FOR EDUCATIONAL USE ONLY ◆
        </p>

        <p className="md:text-right text-xs text-kuro-mist">
          Built with React · Vite · Tailwind CSS · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
