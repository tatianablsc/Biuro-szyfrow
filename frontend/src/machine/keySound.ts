let context: AudioContext | null = null

export function playKeySound(): void {
  if (typeof window === 'undefined' || !('AudioContext' in window)) {
    return
  }
  context ??= new AudioContext()
  const duration = 0.045
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3)
  }
  const source = context.createBufferSource()
  source.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 2400
  const gain = context.createGain()
  gain.gain.value = 0.5
  source.connect(filter).connect(gain).connect(context.destination)
  source.start()
}
