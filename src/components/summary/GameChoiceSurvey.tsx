import { useEffect, useRef, useState, type FormEvent } from 'react'
import { gameScenes } from '../../data/gameScript'
import type { ChoiceRecord } from '../../data/gameTypes'

const gameVersion = 'story-v1'
const formName = 'game-choices-v1'
const scoreBands = ['0–24', '25–49', '50–74', '75–100']

type Counts = Record<string, number>
type ChoiceSummary = { gameVersion: string; updatedAt: string; total: number; scenes: Counts[]; trust: number[]; energy: number[] }
type SurveyProps = { records: ChoiceRecord[]; trust: number; energy: number; onSkip: () => void }

function isSummary(value: unknown): value is ChoiceSummary {
  if (!value || typeof value !== 'object') return false
  const row = value as ChoiceSummary
  const validCounts = (counts: number[]) => counts.every((count) => Number.isInteger(count) && count >= 0) && counts.reduce((total, count) => total + count, 0) === row.total
  return row.gameVersion === gameVersion && /^\d{4}-\d{2}-\d{2}$/.test(row.updatedAt) && Number.isInteger(row.total) && row.total >= 0 &&
    (row.total < 5 || (row.scenes?.length === gameScenes.length && row.scenes.every((counts, index) =>
      !!counts && validCounts(gameScenes[index].choices.map(({ id }) => counts[id]))) &&
      row.trust?.length === scoreBands.length && validCounts(row.trust) && row.energy?.length === scoreBands.length && validCounts(row.energy)))
}

function SurveyResults() {
  const [summary, setSummary] = useState<ChoiceSummary | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    const request = new AbortController()
    async function load() {
      try {
        const response = await fetch('/game-choice-summary.json', { signal: request.signal, cache: 'no-cache' })
        if (!response.ok) throw new Error('Unavailable')
        const result: unknown = await response.json()
        if (!isSummary(result)) throw new Error('Invalid survey summary')
        setSummary(result)
      } catch {
        if (!request.signal.aborted) setUnavailable(true)
      }
    }
    void load()
    return () => request.abort()
  }, [])

  const rows = (values: Array<{ id: string; label: string; count: number }>, total: number) => (
    <ul className="choice-survey__bars">
      {values.map(({ id, label, count }) => (
        <li key={id}>
          <span>{label}</span><meter min={0} max={total} value={count} aria-label={label} />
          <span>{count} 人 · {(count / total * 100).toFixed(1)}%</span>
        </li>
      ))}
    </ul>
  )

  return (
    <details className="choice-survey__results">
      <summary>大家是怎么选择的</summary>
      {unavailable ? <p>汇总暂不可用。</p> : !summary ? <p>正在读取汇总。</p> : (
        <>
          <p>{summary.total < 5 ? '调查正在进行。' : ''}有效提交 <strong>{summary.total}</strong> 份，更新于 {summary.updatedAt}。</p>
          {summary.total < 5 && <p>有效提交达到 5 份后展示选择分布。</p>}
          {summary.total >= 5 && <>
            {gameScenes.map((scene, index) => (
              <section key={scene.id} aria-label={scene.title}>
                <h4>{scene.title}</h4>
                {rows(scene.choices.map(({ id, label }) => ({ id, label, count: summary.scenes[index][id] })), summary.total)}
              </section>
            ))}
            <h4>情境模拟信任值</h4>
            {rows(scoreBands.map((label, index) => ({ id: label, label, count: summary.trust[index] })), summary.total)}
            <h4>情境模拟精力值</h4>
            {rows(scoreBands.map((label, index) => ({ id: label, label, count: summary.energy[index] })), summary.total)}
          </>}
          <p>参与者为自愿提交的读者，汇总呈现他们在游戏情境中的选择。</p>
        </>
      )}
    </details>
  )
}

export function GameChoiceSurvey({ records, trust, energy, onSkip }: SurveyProps) {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'failed'>('idle')
  const busy = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const submissionId = useRef<string | null>(null)
  const demo = new URLSearchParams(window.location.search).get('qa') === 'summary'
  const complete = records.length === gameScenes.length && gameScenes.every((scene, index) =>
    records[index].sceneId === scene.id && scene.choices.some(({ id }) => id === records[index].choiceId))
  useEffect(() => {
    if (open) formRef.current?.focus({ preventScroll: true })
  }, [open])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!complete || demo || busy.current || status === 'sent') return
    const form = new FormData(event.currentTarget)
    if (form.get('consent') !== 'yes' || form.get('bot-field')) return
    busy.current = true
    setStatus('submitting')
    try {
      if (import.meta.env.DEV) throw new Error('Netlify Forms is unavailable in the local development server.')
      submissionId.current ??= crypto.randomUUID()
      const body = new URLSearchParams({
        'form-name': formName,
        'bot-field': '',
        submission_id: submissionId.current,
        submission_kind: 'reader',
        game_version: gameVersion,
        trust: String(trust),
        energy: String(energy),
        submitted_at: new Date().toISOString(),
        experience: String(form.get('experience') ?? ''),
        consent: 'yes',
      })
      records.forEach(({ choiceId }, index) => body.set('choice_' + (index + 1), choiceId))
      const response = await fetch('/game-choice-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok) throw new Error('Submission failed')
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      busy.current = false
    }
  }

  return (
    <section className="choice-survey" aria-label="陪护选择调查">
      <p className="choice-survey__scores">信任值和精力值是情境模拟值，用来呈现游戏选择的后果。</p>
      {!open && status !== 'sent' && <button className="choice-survey__trigger" type="button" onClick={() => setOpen(true)} aria-expanded={false} aria-controls="choice-survey-form">提交我的选择，参与本次调查</button>}
      {open && status !== 'sent' && (
        <form id="choice-survey-form" name={formName} ref={formRef} tabIndex={-1} onSubmit={submit}>
          <p>参与自愿。你同意后，我们会提交五幕选择、游戏版本、最终模拟分数及提交时间，公开内容为汇总结果。跳过可直接继续阅读。</p>
          <p>提交由 Netlify Forms 处理，平台可能记录技术日志。<a href="https://www.netlify.com/privacy/" target="_blank" rel="noreferrer">Netlify 隐私说明 ↗</a></p>
          <label hidden>请留空<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          <label className="choice-survey__experience">
            <span>是否有志愿服务经历（选填）</span>
            <select name="experience"><option value="">请选择</option><option value="yes">有</option><option value="no">无</option></select>
          </label>
          <label className="choice-survey__consent"><input type="checkbox" name="consent" value="yes" required />我同意提交这些游戏选择用于汇总分析。</label>
          {demo && <p>这是结算预览。完成正式游戏后可提交。</p>}
          <div className="choice-survey__actions">
            <button type="submit" disabled={!complete || demo || status === 'submitting'}>{status === 'submitting' ? '正在提交…' : status === 'failed' ? '重试提交' : '同意并提交'}</button>
            <button type="button" onClick={() => { setOpen(false); onSkip() }} disabled={status === 'submitting'}>暂不参与，继续阅读</button>
          </div>
          {status === 'failed' && <p role="alert">这次未能确认提交，请重试或继续阅读。</p>}
        </form>
      )}
      {status === 'sent' && <p role="status">已收到你的选择，谢谢参与。</p>}
      <SurveyResults />
    </section>
  )
}
