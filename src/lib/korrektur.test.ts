import { readFileSync } from 'node:fs'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
// @ts-expect-error Skript ohne Typen
import { bundle } from '../../scripts/funktion.mjs'

let handle: (request: Request) => Promise<Response>
let key: string | undefined
const server = vi.fn<(url: string, init: RequestInit) => Promise<Response>>()

beforeAll(async () => {
  vi.stubGlobal('Deno', {
    env: { get: (name: string) => (name === 'GROQ_API_KEY' ? key : name === 'SUPABASE_URL' ? 'https://projekt.test' : undefined) },
    serve: (handler: typeof handle) => (handle = handler),
  })
  vi.stubGlobal('fetch', server)
  vi.spyOn(console, 'error').mockImplementation(() => undefined)
  await import('../../supabase/korrektur')
})

beforeEach(() => {
  key = 'geheim'
  server.mockReset()
})

const send = async (body: object) => {
  const request = new Request('https://projekt.test/functions/v1/korrektur', {
    method: 'POST',
    headers: { Authorization: 'Bearer anmeldung', apikey: 'oeffentlich' },
    body: JSON.stringify(body),
  })
  return (await handle(request)).json()
}
const groq = (finish: string) => Response.json({ choices: [{ finish_reason: finish, message: { content: '{"mistakes":[]}' } }] })
const text = { task: 'Écrivez.', text: 'Bonjour à tous.' }

describe('Funktion «korrektur»', () => {
  it('fragt Groq erst, wenn die Datenbank zustimmt', async () => {
    server.mockResolvedValueOnce(Response.json('ok')).mockResolvedValueOnce(groq('stop'))
    expect(await send(text)).toEqual({ answer: '{"mistakes":[]}' })
    const [count, ask] = server.mock.calls
    expect(count[1].headers).toMatchObject({ Authorization: 'Bearer anmeldung' })
    expect(ask[0]).toContain('api.groq.com')
    expect(ask[1].body).toContain('Bonjour à tous.')
  })

  it.each([
    [Response.json({ message: 'JWT expired' }, { status: 401 }), 'kein-zugang'],
    [Response.json('eigenes-limit'), 'eigenes-limit'],
    [Response.json('limit'), 'limit'],
  ])('fragt Groq sonst nicht', async (answer, problem) => {
    server.mockResolvedValueOnce(answer)
    expect(await send(text)).toEqual({ problem })
    expect(server).toHaveBeenCalledTimes(1)
  })

  it('versucht es bei einer abgebrochenen Antwort ein zweites Mal', async () => {
    server.mockResolvedValueOnce(Response.json('ok')).mockResolvedValueOnce(groq('length')).mockResolvedValueOnce(groq('stop'))
    expect(await send(text)).toHaveProperty('answer')
  })

  it('meldet Fehler, ohne Einzelheiten zu verraten', async () => {
    server.mockResolvedValueOnce(Response.json('ok')).mockResolvedValueOnce(Response.json({}, { status: 429 }))
    expect(await send(text)).toEqual({ problem: 'warten' })
    server.mockResolvedValueOnce(Response.json('ok')).mockResolvedValueOnce(Response.json({ error: { message: 'tokens per day (TPD)' } }, { status: 429 }))
    expect(await send(text)).toEqual({ problem: 'limit' })
    server.mockResolvedValueOnce(Response.json('ok')).mockRejectedValueOnce(new Error('geheim'))
    expect(await send(text)).toEqual({ problem: 'fehler' })
    expect(await send({ task: 'x', text: 'a'.repeat(6001) })).toEqual({ problem: 'zu-lang' })
    expect(await send({ text: 3 })).toEqual({ problem: 'anfrage' })
    key = undefined
    expect(await send(text)).toEqual({ problem: 'kein-schluessel' })
  })

  it('ist die Fassung zum Einfügen aktuell', async () => {
    expect(readFileSync('supabase/functions/korrektur/index.ts', 'utf8')).toBe(await bundle())
  })
})
