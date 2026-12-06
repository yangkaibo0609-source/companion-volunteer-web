import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const gameVersion = 'story-v1'
const optionIds = ['A', 'B', 'C', 'D']
const sceneCount = 5
const minimumSample = 5
const scoreValue = /^(?:0|[1-9]\d?|100)$/
const submissionId = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i
const updatedAt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date())
const seen = new Set()
const input = process.argv[2] ? resolve(process.argv[2]) : 0
const records = JSON.parse(readFileSync(input, 'utf8').replace(/^\uFEFF/, ''))
if (!Array.isArray(records)) throw new Error('Expected a JSON array of verified Netlify form submissions.')

const stats = {
  gameVersion,
  updatedAt,
  total: 0,
  scenes: Array.from({ length: sceneCount }, () => Object.fromEntries(optionIds.map((option) => [option, 0]))),
  trust: [0, 0, 0, 0],
  energy: [0, 0, 0, 0],
}

for (const record of records) {
  const data = record?.data
  if (!data || record.state === 'spam' || record.spam === true || data.submission_kind !== 'reader' ||
      data.consent !== 'yes' || data['bot-field'] || data.game_version !== gameVersion ||
      !submissionId.test(data.submission_id) || seen.has(data.submission_id) ||
      !scoreValue.test(data.trust) || !scoreValue.test(data.energy) || !Number.isFinite(Date.parse(data.submitted_at))) continue

  const choices = stats.scenes.map((_, index) => data[`choice_${index + 1}`])
  if (!choices.every((choice) => optionIds.includes(choice))) continue
  seen.add(data.submission_id)
  stats.total += 1
  choices.forEach((choice, index) => { stats.scenes[index][choice] += 1 })
  stats.trust[Math.min(3, Math.floor(Number(data.trust) / 25))] += 1
  stats.energy[Math.min(3, Math.floor(Number(data.energy) / 25))] += 1
}

if (stats.total < minimumSample) {
  stats.scenes = []
  stats.trust = []
  stats.energy = []
}

const json = JSON.stringify(stats, null, 2) + '\n'
if (process.argv[3]) writeFileSync(resolve(process.argv[3]), json, 'utf8')
else process.stdout.write(json)
