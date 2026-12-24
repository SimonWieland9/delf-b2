export interface Recording {
  url: string
  /** Sekunden, in denen wirklich gesprochen wurde */
  spoken: number
  length: number
  /** Dateiendung passend zum Format des Browsers */
  extension: string
}

export interface ActiveRecording {
  stop(): Promise<Recording>
  cancel(): void
  /** Lautstärke von 0 bis 1 für die Anzeige */
  level(): number
}

/**
 * Nimmt auf und misst dabei, wie lange tatsächlich gesprochen wird. Die Aufnahme
 * bleibt im Speicher dieser Seite und verlässt das Gerät nicht.
 */
export async function startRecording(): Promise<ActiveRecording> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const recorder = new MediaRecorder(stream)
  const chunks: Blob[] = []
  recorder.ondataavailable = (event) => chunks.push(event.data)

  const context = new AudioContext()
  // Auf dem iPhone beginnt die Messung sonst angehalten.
  void context.resume()
  const analyser = context.createAnalyser()
  analyser.fftSize = 1024
  context.createMediaStreamSource(stream).connect(analyser)
  const samples = new Float32Array(analyser.fftSize)
  let current = 0
  let floor = 0.01
  let spokenTicks = 0
  let quietTicks = 99
  let measured = false
  const tick = setInterval(() => {
    measured ||= context.state === 'running'
    analyser.getFloatTimeDomainData(samples)
    current = Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length)
    // Das Grundrauschen passt sich langsam nach oben und schnell nach unten an.
    floor = current < floor ? current * 0.5 + floor * 0.5 : floor * 1.002
    quietTicks = current > Math.max(0.012, floor * 3) ? 0 : quietTicks + 1
    // Kurze Pausen zwischen Wörtern gehören zum Sprechen.
    if (quietTicks < 8) spokenTicks++
  }, 100)

  const started = Date.now()
  const release = () => {
    clearInterval(tick)
    stream.getTracks().forEach((track) => track.stop())
    void context.close()
  }
  recorder.start()

  return {
    level: () => Math.min(1, current * 8),
    cancel() {
      recorder.onstop = null
      if (recorder.state !== 'inactive') recorder.stop()
      release()
    },
    stop: () =>
      new Promise((resolve) => {
        recorder.onstop = () => {
          release()
          const length = Math.round((Date.now() - started) / 1000)
          resolve({
            url: URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })),
            // Ohne Messung zählt die halbe Zeit, wie beim Sprechen ohne Mikrofon.
            spoken: measured ? Math.min(length, Math.round(spokenTicks / 10)) : Math.round(length / 2),
            length,
            extension: /mp4|aac/.test(recorder.mimeType) ? 'm4a' : /ogg/.test(recorder.mimeType) ? 'ogg' : 'webm',
          })
        }
        recorder.stop()
      }),
  }
}
