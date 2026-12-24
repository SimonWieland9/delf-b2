import { t } from '../i18n'
import known from '../content/audio.json'
import { audioKey, voiceFor } from './audio-key'
import type { Line, VoiceId } from './types'

const available = new Set<string>(known as string[])
const blobs = new Map<string, Promise<string>>()

/** Kürzeste gültige WAV-Datei ohne Ton. Schaltet das Abspielen auf dem iPhone beim ersten Tippen frei. */
const silence = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='

let player: HTMLAudioElement | null = null
let run = 0

function load(key: string): Promise<string> {
  let entry = blobs.get(key)
  if (!entry) {
    entry = fetch(`${import.meta.env.BASE_URL}audio/${key}.mp3`).then(async (response) => {
      if (!response.ok) throw new Error(`Ton nicht gefunden: ${response.status}`)
      return URL.createObjectURL(await response.blob())
    })
    entry.catch(() => blobs.delete(key))
    blobs.set(key, entry)
  }
  return entry
}

const pause = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds))

function playUrl(url: string, rate: number): Promise<void> {
  const element = player!
  return new Promise((resolve, reject) => {
    element.onended = () => resolve()
    element.onerror = () => reject(new Error(t('Der Ton lässt sich nicht abspielen.')))
    // Vor dem Ende meldet der Browser auch eine Pause. Sonst hat die Seite gestoppt oder ein Anruf unterbrochen;
    // das unterscheidet der Aufrufer.
    element.onpause = () => element.ended || reject(new Error(t('Der Ton wurde unterbrochen. Spiele ihn noch einmal ab.')))
    element.src = url
    element.playbackRate = rate
    element.play().catch(reject)
  })
}

/** Ersatz über die Gerätestimme, falls eine Datei fehlt oder das Netz weg ist. */
async function speakWithDevice(text: string, rate: number): Promise<void> {
  if (!('speechSynthesis' in window)) throw new Error(t('Kein Ton verfügbar.'))
  // Manche Browser laden ihre Stimmen erst nach der ersten Anfrage.
  if (speechSynthesis.getVoices().length === 0) {
    await Promise.race([new Promise((resolve) => speechSynthesis.addEventListener('voiceschanged', resolve, { once: true })), pause(1000)])
  }
  return new Promise((resolve, reject) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'fr-FR'
    utterance.voice = speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith('fr')) ?? null
    if (!utterance.voice) {
      reject(new Error(t('Der Ton ist gerade nicht erreichbar. Prüfe die Internetverbindung.')))
      return
    }
    utterance.rate = rate
    utterance.onend = () => resolve()
    utterance.onerror = () => reject(new Error(t('Der Ton lässt sich nicht abspielen.')))
    speechSynthesis.speak(utterance)
  })
}

/** Spielt Zeilen nacheinander. Ein neuer Aufruf oder `stopAudio` beendet den laufenden. */
export async function playLines(lines: Line[], options: { rate?: number; onLine?: (index: number) => void } = {}): Promise<boolean> {
  stopAudio()
  const mine = run
  player ??= new Audio()
  player.src = silence
  void player.play().catch(() => undefined)
  const { rate = 1, onLine } = options
  for (const [index, line] of lines.entries()) {
    const key = audioKey(line.voice, line.text)
    if (lines[index + 1]) void load(audioKey(lines[index + 1].voice, lines[index + 1].text)).catch(() => undefined)
    const url = available.has(key) ? await load(key).catch(() => null) : null
    if (mine !== run) return false
    onLine?.(index)
    try {
      await (url ? playUrl(url, rate) : speakWithDevice(line.text, rate))
    } catch (error) {
      // Ein neuer Aufruf bricht den alten ab, das ist kein Fehler.
      if (mine !== run) return false
      throw error
    }
    if (mine !== run) return false
    if (index < lines.length - 1) await pause(350)
    if (mine !== run) return false
  }
  return true
}

export const speak = (text: string, rate = 1, voice: VoiceId = voiceFor(text)) => playLines([{ voice, text }], { rate })

export function stopAudio() {
  run++
  player?.pause()
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

export const hasAudio = (voice: VoiceId, text: string) => available.has(audioKey(voice, text))

/** Lädt Dateien vorab in den Speicher des Browsers, damit sie ohne Netz verfügbar sind. */
export async function prefetch(lines: Line[], onProgress: (done: number, total: number) => void): Promise<void> {
  let done = 0
  for (const line of lines) {
    const response = await fetch(`${import.meta.env.BASE_URL}audio/${audioKey(line.voice, line.text)}.mp3`)
    if (!response.ok) throw new Error('Laden unterbrochen')
    await response.arrayBuffer()
    onProgress(++done, lines.length)
  }
}
