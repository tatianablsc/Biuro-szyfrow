let context: AudioContext | null = null

export function playVoiceBlip(baseFrequency: number, letter: string): void {
  if (typeof window === 'undefined' || !('AudioContext' in window)) {
    return
  }
  context ??= new AudioContext()
  const code = letter.toUpperCase().charCodeAt(0)
  const step = Number.isNaN(code) ? 0 : (code % 7) - 3
  const frequency = baseFrequency * Math.pow(2, step / 12)
  const now = context.currentTime
  const oscillator = context.createOscillator()
  oscillator.type = 'triangle'
  oscillator.frequency.setValueAtTime(frequency * 1.15, now)
  oscillator.frequency.exponentialRampToValueAtTime(frequency, now + 0.05)
  const gain = context.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.18, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.08)
}
