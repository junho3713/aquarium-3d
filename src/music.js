// Blue Arc, 24 bars at 80 BPM. The MP3s have a circular 240 ms handle
// on each side so the loop never crosses a codec's end padding.
const lead = 0.24
const duration = 72
const zones = {
  '산호 정원': { deep: 0,    bass: 0,   volume: 1 },
  '상어 터널': { deep: 0.32, bass: 2.5, volume: 0.95 },
  '고대 바다': { deep: 0.72, bass: 1.5, volume: 0.97 },
  '먼바다':   { deep: 1,    bass: 0,   volume: 0.89 },
  '고래 해역': { deep: 1,    bass: 0,   volume: 0.76 }
}

export async function loadMusic(ctx, master) {
  async function decode(name) {
    const file = await fetch('./assets/blue-arc-' + name + '.mp3')
    if (!file.ok) throw new Error('Blue Arc ' + name + ': HTTP ' + file.status)
    const buffer = await ctx.decodeAudioData(await file.arrayBuffer())
    if (buffer.duration < lead + duration) throw new Error('Incomplete music loop')
    return buffer
  }
  const buffers = await Promise.all(['reef', 'sea'].map(decode))
  const low = ctx.createBiquadFilter()
  low.type = 'lowshelf'
  low.frequency.value = 135
  const high = ctx.createBiquadFilter()
  high.type = 'highshelf'
  high.frequency.value = 2100
  const level = ctx.createGain()
  level.gain.value = 0
  low.connect(high).connect(level).connect(master)

  // Keep the transports sample-aligned, even when a layer is inaudible.
  const start = ctx.currentTime + 0.06
  const [reef, sea] = buffers.map(buffer => {
    const source = ctx.createBufferSource()
    const layer = ctx.createGain()
    source.buffer = buffer
    source.loop = true
    source.loopStart = lead
    source.loopEnd = lead + duration
    source.connect(layer).connect(low)
    source.start(start, lead)
    return layer.gain
  })

  let initial = true
  return (name, light) => {
    const zone = zones[name] || zones['산호 정원']
    const night = light === 'night' ? 1 : light === 'dusk' ? 0.4 : 0
    const mix = zone.deep + (1 - zone.deep) * night * 0.72
    const now = ctx.currentTime
    function change(param, target) {
      if (initial) param.setValueAtTime(target, now)
      else param.setTargetAtTime(target, now, 0.85)
    }
    // Linear fades preserve the common piano and pad in both arrangements.
    change(reef, 1 - mix)
    change(sea, mix)
    change(low.gain, zone.bass)
    change(high.gain, -4 * night)
    level.gain.setTargetAtTime(0.85 * zone.volume * (1 - 0.14 * night), now, initial ? 0.35 : 0.85)
    initial = false
  }
}
