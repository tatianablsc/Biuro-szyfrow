let context: AudioContext | null = null

function audio(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) {
    return null
  }
  context ??= new AudioContext()
  return context
}

function noiseBurst(ctx: AudioContext, duration: number, frequency: number, volume: number): void {
  const length = Math.floor(ctx.sampleRate * duration)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let index = 0; index < length; index++) {
    data[index] = (Math.random() * 2 - 1) * Math.pow(1 - index / length, 3)
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = frequency
  const gain = ctx.createGain()
  gain.gain.value = volume
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start()
}

export function playKeyClick(): void {
  const ctx = audio()
  if (ctx) {
    noiseBurst(ctx, 0.04, 2400 + Math.random() * 600, 0.35)
  }
}

export function playStamp(): void {
  const ctx = audio()
  if (!ctx) {
    return
  }
  noiseBurst(ctx, 0.12, 180, 1.2)
  const now = ctx.currentTime
  const oscillator = ctx.createOscillator()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(110, now)
  oscillator.frequency.exponentialRampToValueAtTime(45, now + 0.15)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.4, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18)
  oscillator.connect(gain).connect(ctx.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.2)
}
