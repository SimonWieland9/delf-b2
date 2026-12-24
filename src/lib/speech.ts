function frenchVoice(): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('fr'))
  return voices.find((voice) => /premium|enhanced|natural|google/i.test(voice.name)) ?? voices[0]
}

/** Manche Browser laden Stimmen verzögert. */
export async function hasFrenchVoice(): Promise<boolean> {
  if (!('speechSynthesis' in window)) return false
  if (frenchVoice()) return true
  await new Promise<void>((resolve) => {
    speechSynthesis.addEventListener('voiceschanged', () => resolve(), { once: true })
    setTimeout(resolve, 1500)
  })
  return Boolean(frenchVoice())
}

/** Liest Satz für Satz, weil lange Texte in einigen Browsern abbrechen. */
export async function speak(text: string, rate = 1): Promise<void> {
  stopSpeaking()
  const sentences = text.match(/[^.!?…]+[.!?…]*\s*/g) ?? [text]
  for (const sentence of sentences) {
    const finished = await new Promise<boolean>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(sentence.trim())
      utterance.lang = 'fr-FR'
      utterance.voice = frenchVoice() ?? null
      utterance.rate = rate
      utterance.onend = () => resolve(true)
      utterance.onerror = () => resolve(false)
      speechSynthesis.speak(utterance)
    })
    if (!finished) return
  }
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}
