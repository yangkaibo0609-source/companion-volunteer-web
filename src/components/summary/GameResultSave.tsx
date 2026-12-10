import { useRef, useState } from 'react'
import type { ChoiceRecord } from '../../data/gameTypes'

type Props = { trust: number; energy: number; records: ChoiceRecord[] }
type SaveState = 'idle' | 'saving' | 'saved' | 'error'

export function GameResultSave({ trust, energy, records }: Props) {
  const [state, setState] = useState<SaveState>('idle')
  const experienceId = useRef<string | null>(null)
  const inFlight = useRef(false)
  const isPreview = new URLSearchParams(window.location.search).get('qa') === 'summary'

  async function save() {
    if (isPreview || inFlight.current || state === 'saved') return
    inFlight.current = true
    setState('saving')

    try {
      experienceId.current ??= window.crypto.randomUUID()
      const response = await fetch('/.netlify/functions/game-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experienceId: experienceId.current,
          gameVersion: '1',
          trust,
          energy,
          choices: records.map(({ sceneId, choiceId }) => ({ sceneId, choiceId })),
        }),
      })
      if (!response.ok || (await response.json()).saved !== true) throw new Error('Result was not saved')
      setState('saved')
    } catch {
      setState('error')
    } finally {
      inFlight.current = false
    }
  }

  return (
    <div className="game-result-save">
      <p>信任值与精力值为游戏设定，不测量真实心理状态。你可以匿名提交本次体验结果，用于本站互动统计，无需提供姓名或联系方式。</p>
      <button type="button" onClick={save} disabled={isPreview || state === 'saving' || state === 'saved'}>
        匿名提交本次体验结果
      </button>
      <span role="status">
        {isPreview && '预览模式'}
        {state === 'saving' && '保存中…'}
        {state === 'saved' && '已保存'}
        {state === 'error' && '暂未保存，可重试'}
      </span>
    </div>
  )
}
