import { correctionPrompt, groqRequest } from '../src/lib/assignment'

declare const Deno: { env: { get(name: string): string | undefined }; serve(handler: (request: Request) => Response | Promise<Response>): void }

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const reply = (body: object, status = 200) => Response.json(body, { status, headers })

/** Zählt die Korrektur in der Datenbank. Sie prüft dabei die Anmeldung, ohne gültiges Konto gibt es keine Zahl. */
async function admit(request: Request): Promise<string> {
  const answer = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/korrektur_zaehlen`, {
    method: 'POST',
    headers: {
      Authorization: request.headers.get('Authorization') ?? '',
      apikey: request.headers.get('apikey') ?? Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      'Content-Type': 'application/json',
    },
    body: '{}',
  })
  return answer.ok ? await answer.json() : 'kein-zugang'
}

async function handle(request: Request): Promise<Response> {
  const key = Deno.env.get('GROQ_API_KEY')?.trim()
  if (request.method === 'OPTIONS') return new Response(key ? 'bereit' : 'GROQ_API_KEY fehlt', { headers })
  if (!key) return reply({ problem: 'kein-schluessel' })

  const { task, text, language } = await request.json().catch(() => ({}))
  if (typeof task !== 'string' || typeof text !== 'string' || !text.trim()) return reply({ problem: 'anfrage' })
  if (task.length > 1500 || text.length > 6000) return reply({ problem: 'zu-lang' })

  const admitted = await admit(request)
  if (admitted !== 'ok') return reply({ problem: admitted })

  const body = JSON.stringify(groqRequest(correctionPrompt(task, text, language === 'fr' ? 'fr' : 'de')))
  // Manchmal bricht das Modell mitten in der Antwort ab, ein zweiter Versuch gelingt meist.
  for (let attempt = 1; attempt <= 2; attempt++) {
    const answer = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body,
      signal: AbortSignal.timeout(40_000),
    })
    const data = await answer.json().catch(() => ({}))
    const choice = data.choices?.[0]
    if (answer.ok && choice?.finish_reason === 'stop') return reply({ answer: choice.message.content })
    if (answer.status === 429) return reply({ problem: /per day/.test(data.error?.message) ? 'limit' : 'warten' })
    console.error('Groq', answer.status, choice?.finish_reason, data.error?.message)
  }
  return reply({ problem: 'ki' })
}

Deno.serve((request) =>
  handle(request).catch((error) => {
    console.error(error)
    return reply({ problem: 'fehler' })
  }),
)
