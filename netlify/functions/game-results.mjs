import { timingSafeEqual } from 'node:crypto'
import { getDeployStore, getStore } from '@netlify/blobs'

const version = '1'
const sceneIds = ['scene-01', 'scene-02', 'scene-03', 'scene-04', 'scene-05']
const choiceIds = new Set(['A', 'B', 'C', 'D'])
const experienceIdFormat = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/
const maxBodyLength = 2048
const headers = { 'Cache-Control': 'no-store' }

function isScore(value) {
  return Number.isInteger(value) && value >= 0 && value <= 100
}

function readResult(value) {
  if (!value || typeof value !== 'object') return null
  const { experienceId, gameVersion, trust, energy, choices } = value
  if (typeof experienceId !== 'string' || !experienceIdFormat.test(experienceId)) return null
  if (gameVersion !== version || !isScore(trust) || !isScore(energy)) return null
  if (!Array.isArray(choices) || choices.length !== sceneIds.length) return null
  if (!choices.every((choice, index) => choice?.sceneId === sceneIds[index] && choiceIds.has(choice.choiceId))) return null

  return {
    experienceId,
    gameVersion,
    trust,
    energy,
    choices: choices.map(({ sceneId, choiceId }) => ({ sceneId, choiceId })),
    receivedAt: new Date().toISOString(),
  }
}

function canExport(request) {
  const token = process.env.GAME_RESULTS_EXPORT_TOKEN
  if (!token) return false

  const supplied = Buffer.from(request.headers.get('Authorization') ?? '')
  const expected = Buffer.from(`Bearer ${token}`)
  return supplied.length === expected.length && timingSafeEqual(supplied, expected)
}

async function exportResults(store) {
  const rows = [['experience_id', 'game_version', 'trust', 'energy', ...sceneIds, 'received_at_utc'].join(',')]
  for await (const page of store.list({ paginate: true })) {
    for (const { key } of page.blobs) {
      const record = await store.get(key, { type: 'json' })
      if (!record) continue
      const { experienceId, gameVersion, trust, energy, choices, receivedAt } = record
      rows.push([experienceId, gameVersion, trust, energy, ...choices.map(({ choiceId }) => choiceId), receivedAt].join(','))
    }
  }

  return new Response(rows.join('\r\n') + '\r\n', {
    headers: {
      ...headers,
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="game-results.csv"',
    },
  })
}

export default async function gameResults(request, context) {
  if (request.method !== 'POST' && request.method !== 'GET') {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, POST' } })
  }
  if (request.method === 'GET' && !canExport(request)) {
    return new Response(null, { status: 401, headers })
  }

  try {
    const isProduction = context.deploy?.context === 'production' && context.deploy.published
    const store = isProduction
      ? getStore({ name: 'volunteer-game-results', consistency: 'strong' })
      : getDeployStore('volunteer-game-results-test')

    if (request.method === 'GET') return await exportResults(store)

    if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return Response.json({ saved: false }, { status: 415, headers })
    }

    const body = await request.text()
    if (body.length > maxBodyLength) return Response.json({ saved: false }, { status: 413, headers })

    let value
    try {
      value = JSON.parse(body)
    } catch {
      return Response.json({ saved: false }, { status: 400, headers })
    }

    const record = readResult(value)
    if (!record) return Response.json({ saved: false }, { status: 400, headers })

    await store.setJSON(record.experienceId, record, { onlyIfNew: true })
    return Response.json({ saved: true }, { headers })
  } catch {
    return Response.json({ saved: false }, { status: 503, headers })
  }
}
