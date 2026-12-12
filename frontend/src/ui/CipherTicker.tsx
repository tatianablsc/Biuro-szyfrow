const GROUPS = [
  'KXZQP', 'RTWLM', 'OEBNC', 'YUGHA', 'DSVIF', 'PLQOR', 'NMEZT', 'WAKCU', 'BHXJY', 'GIDVS',
  'TQRNE', 'ZLKOP', 'MUFAW', 'CYBGH', 'XEDIJ', 'VRSNQ', 'AOLTK', 'HWZMB', 'JFUCE', 'GPYDX',
]

export function CipherTicker() {
  const line = GROUPS.join('   ')
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center gap-4 overflow-hidden border-t border-white/5 bg-[#0b0b0d] px-6 py-3 text-xs tracking-[0.3em] text-cream/45">
      <span className="shrink-0 rounded-full border border-cream/25 px-3 py-0.5 text-[0.65rem] text-[#b9b9c2]">Nasłuch</span>
      <div className="overflow-hidden">
        <div className="ticker flex w-max gap-12 whitespace-nowrap">
          <span>{line}</span>
          <span>{line}</span>
        </div>
      </div>
    </div>
  )
}
