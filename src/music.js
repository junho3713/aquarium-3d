// MP3s have 240 ms of padding on either side. The Sunlit tracks play
// their full intro once, then loop back just beyond its overlap with the outro.
const tracks = {
  reef:  { file: 'sunlit-coral-reefs',   title: 'Sunlit Coral Reefs ①', start: 1,    end: 124.64, gain: .86 },
  reef2: { file: 'sunlit-coral-reefs-2', title: 'Sunlit Coral Reefs ②', start: .9,   end: 85.2,   gain: .95 },
  abyss: { file: 'sunlit-abyss',         title: 'Sunlit Abyss',        start: 2.84, end: 214.64, gain: .81 },
  arc:   { file: 'blue-arc-reef',        title: 'Blue Arc · 산호 정원', start: .24,  end: 72.24,  gain: .73 },
  open:  { file: 'blue-arc-sea',         title: 'Blue Arc · 먼바다',    start: .24,  end: 72.24,  gain: .81 }
}

export function trackFor(choice, zone, light) {
  if (choice !== 'auto') return choice
  return light === 'night' || ['고대 바다','먼바다','고래 해역','심해 관측소','해파리관','가오리관','숲길','해중림 수조','일본거미게 수조','해마의 숲','갯민숭달팽이 수조','강숲길','피라루쿠 수조','해안 통로','해달 수조','해파리 회랑','라군해파리 수조','꽃모자해파리 수조','빗해파리 수조','나선의 바다 통로','껍데기 단면','앵무조개 수조','암모나이트 수조','계곡길','산골 개울','계곡의 숲 입구','고대 해협','오로라 해안','벚꽃 정원'].includes(zone) ? 'abyss' : 'reef'
}

// Decode only the requested track. Keep the current one audible until its
// replacement is ready, and discard late responses after rapid changes.
export function musicPlayer(ctx, master, report) {
  const bus = ctx.createGain()
  bus.connect(master)
  let current = null, pending = null

  function retire() {
    if (!current) return
    const {source, gain} = current
    gain.gain.setTargetAtTime(0, ctx.currentTime, .34)
    source.stop(ctx.currentTime + 2.5)
    current = null
  }

  async function select(key) {
    if (pending?.key === key) return
    pending?.abort.abort()
    pending = null
    if (key === 'water') {
      retire()
      report('바다 소리만', false)
      return
    }
    if (current?.key === key) {
      report(tracks[key].title, true)
      return
    }
    const track = tracks[key]
    const request = {key, abort: new AbortController()}
    pending = request
    report(track.title + ' 불러오는 중', !!current)
    try {
      const response = await fetch('./assets/' + track.file + '.mp3', {signal: request.abort.signal})
      if (!response.ok) throw new Error('HTTP ' + response.status)
      const data = await response.arrayBuffer()
      if (pending !== request) return
      const buffer = await ctx.decodeAudioData(data)
      if (pending !== request) return
      if (buffer.duration < track.end) throw new Error('Incomplete music file')
      const source = ctx.createBufferSource(), gain = ctx.createGain()
      source.buffer = buffer
      source.loop = true
      source.loopStart = track.start
      source.loopEnd = track.end
      source.connect(gain).connect(bus)
      source.onended = () => {source.disconnect();gain.disconnect()}
      const now = ctx.currentTime
      gain.gain.value = 0
      gain.gain.setTargetAtTime(track.gain, now, current ? .54 : .17)
      source.start(now, .24)
      retire()
      current = {key, source, gain}
      report(track.title, true)
    } catch (error) {
      if (pending !== request) return
      console.warn(track.title, error)
      retire()
      report('재생 실패 · 곡을 다시 선택하세요', false)
    } finally {
      if (pending === request) pending = null
    }
  }

  return {
    select,
    volume(value) { bus.gain.setTargetAtTime(value, ctx.currentTime, .06) }
  }
}
