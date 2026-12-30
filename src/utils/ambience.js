// 用 Web Audio 產生環境音，不需要音檔
// 做法是循環播放一段隨機雜訊，再用濾波器調成不同的聲音
const SOUNDS = {
  // 微風
  sunny: { type: 'lowpass', frequency: 350, gain: 0.25 },
  // 雨聲
  rain: { type: 'bandpass', frequency: 1800, gain: 0.35 },
  // 下雪時低沉的風聲
  snow: { type: 'lowpass', frequency: 180, gain: 0.4 },
}

export const createAmbience = () => {
  let context
  let filter
  let volume

  const start = () => {
    context = new AudioContext()

    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true

    filter = context.createBiquadFilter()
    volume = context.createGain()
    volume.gain.value = 0

    source.connect(filter).connect(volume).connect(context.destination)
    source.start()
  }

  const play = (name) => {
    if (!context) start()
    const sound = SOUNDS[name]
    filter.type = sound.type
    filter.frequency.value = sound.frequency
    // 慢慢變大聲，避免突然出現聲音
    volume.gain.setTargetAtTime(sound.gain, context.currentTime, 0.5)
  }

  const stop = () => {
    context?.close()
    context = undefined
  }

  return { play, stop }
}
