import { useCallback, useEffect, useRef, useState } from 'react'
import { voiceGroups, type VoiceGroup } from '../../data/investigationData'

type ClipSelection = { group: VoiceGroup; index: number }
type Playback = {
  groupId: string
  status: 'paused' | 'loading' | 'playing' | 'error'
  elapsed: number
}

const idle: Playback = { groupId: '', status: 'paused', elapsed: 0 }

function groupDuration(group: VoiceGroup, end = group.clips.length) {
  return group.clips.slice(0, end).reduce((total, clip) => total + clip.duration, 0)
}

function formatDuration(duration: number) {
  const seconds = Math.round(duration)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export function VolunteerVoiceWall() {
  const sectionRef = useRef<HTMLElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const selection = useRef<ClipSelection | null>(null)
  const attempt = useRef(0)
  const [playback, setPlayback] = useState<Playback>(idle)

  const stop = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !selection.current) return
    selection.current = null
    attempt.current += 1
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    setPlayback(idle)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const observer = section && typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) stop()
      })
      : null
    if (section) observer?.observe(section)

    const handleVisibility = () => {
      if (document.hidden) stop()
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
      stop()
    }
  }, [stop])

  function updateStatus(status: Playback['status']) {
    setPlayback((current) => ({ ...current, status }))
  }

  async function playClip(group: VoiceGroup, index: number, restart = false) {
    const audio = audioRef.current
    if (!audio) return
    const clip = group.clips[index]
    const playAttempt = ++attempt.current
    const sameClip = selection.current?.group === group && selection.current.index === index
    selection.current = { group, index }
    setPlayback((current) => ({
      groupId: group.id,
      status: 'loading',
      elapsed: sameClip && !restart ? current.elapsed : groupDuration(group, index),
    }))

    if (!sameClip) audio.src = clip.src
    else if (audio.error) audio.load()
    else if (restart) audio.currentTime = 0

    try {
      await audio.play()
    } catch (error) {
      if (attempt.current !== playAttempt) return
      updateStatus(error instanceof DOMException && error.name === 'AbortError' ? 'paused' : 'error')
    }
  }

  function toggleGroup(group: VoiceGroup) {
    const audio = audioRef.current
    if (!audio) return
    const current = selection.current
    const sameGroup = current?.group === group
    if (sameGroup && !audio.paused && !audio.ended) {
      attempt.current += 1
      audio.pause()
      updateStatus('paused')
      return
    }

    const restart = sameGroup && audio.ended
    void playClip(group, sameGroup && !restart ? current.index : 0, restart)
  }

  function advanceClip() {
    const current = selection.current
    if (!current || !audioRef.current?.ended) return
    const { group, index } = current
    if (index + 1 < group.clips.length) {
      void playClip(group, index + 1)
      return
    }
    setPlayback({ groupId: group.id, status: 'paused', elapsed: groupDuration(group) })
  }

  return (
    <section ref={sectionRef} className="volunteer-voice-wall" aria-labelledby="volunteer-voice-title">
      <header className="investigation-heading investigation-heading--compact">
        <p className="summary-kicker">七组真实语音</p>
        <h2 id="volunteer-voice-title">听见他们自己的声音</h2>
        <p>每一张人物卡，保存一段完整讲述。</p>
      </header>

      <div className="voice-portrait-grid">
        {voiceGroups.map((group) => {
          const status = playback.groupId === group.id ? playback.status : 'paused'
          const total = groupDuration(group)
          const progress = playback.groupId === group.id ? Math.min(playback.elapsed / total, 1) : 0
          const canPause = status === 'playing' || status === 'loading'
          const action = canPause ? '暂停' : status === 'error' ? '重试播放' : '播放'

          return (
            <article className="voice-portrait" key={group.id}>
              <div className="voice-portrait__identity">
                <img alt="" src={group.avatar} />
                <div><span>受访者 {group.id}</span><strong>{group.label}</strong></div>
              </div>
              <div className="voice-portrait__clips">
                <div className="voice-clip">
                  <button
                    aria-label={`${action}${group.label}语音`}
                    className={status === 'playing' ? 'is-playing' : ''}
                    onClick={() => toggleGroup(group)}
                    type="button"
                  >
                    <span className="voice-clip__play" aria-hidden="true">{canPause ? 'Ⅱ' : '▶'}</span>
                    <span className="voice-clip__waves" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                    <span className="voice-clip__progress" aria-hidden="true"><i style={{ width: `${progress * 100}%` }} /></span>
                    <span className="voice-clip__duration" aria-live="polite">
                      {status === 'loading' ? '加载中' : status === 'error' ? '重试' : formatDuration(total)}
                    </span>
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
      <audio
        className="voice-sequence-audio"
        ref={audioRef}
        preload="none"
        onEnded={advanceClip}
        onError={(event) => {
          if (selection.current && event.currentTarget.error) {
            attempt.current += 1
            updateStatus('error')
          }
        }}
        onPlaying={(event) => {
          if (selection.current && !event.currentTarget.paused) updateStatus('playing')
        }}
        onTimeUpdate={(event) => {
          const current = selection.current
          if (!current) return
          const elapsed = groupDuration(current.group, current.index) + event.currentTarget.currentTime
          setPlayback((previous) => ({ ...previous, elapsed }))
        }}
      />
    </section>
  )
}
