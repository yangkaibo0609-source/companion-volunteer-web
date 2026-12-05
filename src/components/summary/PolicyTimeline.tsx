import { useEffect, useRef } from 'react'
import { ticketTransitionText } from '../../data/dataNewsContent'
import { policyScenes, type PolicyNode } from '../../data/policyTimeline'
import './revision.css'

const curves = [
  'M50 0C55 14 64 29 60 50S45 84 46 100',
  'M46 0C45 16 37 31 41 50S55 84 50 100',
]

function PolicyBranch({ node, index }: { node: PolicyNode; index: number }) {
  const left = index % 2 === 0
  const revealId = 'leaf-reveal-' + node.id
  const isVolunteer = node.track === '志愿者保障'
  return (
    <li className={'leaf-node ' + (left ? 'leaf-node--left' : 'leaf-node--right')} id={'policy-' + node.id} data-leaf-node>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="leaf-node__veins" aria-hidden="true">
        <defs>
          <clipPath id={revealId}><rect className="leaf-node__clip" width="100" height="100" /></clipPath>
        </defs>
        <path d={curves[index % 2]} className="leaf-node__ghost" />
        <path d={curves[index % 2]} className="leaf-node__stem" clipPath={'url(#' + revealId + ')'} />
        <path
          d={left ? 'M60 50C49 40 24 22 2 30' : 'M41 50C53 39 76 22 98 30'}
          className={'leaf-node__twig' + (isVolunteer ? ' leaf-node__twig--gold' : '')}
        />
      </svg>
      <div className="leaf-node__body">
        <details>
          <summary>
            <span className="leaf-node__year">{node.dateLabel}</span>
            <span className="leaf-node__title">{node.shortName}<span className="leaf-node__toggle" aria-hidden="true" /></span>
            {node.update && <span className="leaf-node__update">采访之后 · 报道更新</span>}
          </summary>
          <div className="leaf-node__detail">
            <h3>{node.name}</h3>
            <dl>
              <div><dt>发文机关</dt><dd>{node.organization}</dd></div>
              <div><dt>日期</dt><dd>{node.dates}</dd></div>
              <div><dt>文号</dt><dd>{node.code ?? '公开稿未列'}</dd></div>
              <div><dt>条款摘要</dt><dd>{node.clause}</dd></div>
              <div><dt>编辑解读</dt><dd>{node.interpretation}</dd></div>
            </dl>
            <a href={node.url} target="_blank" rel="noreferrer">查阅官方原文 ↗</a>
          </div>
        </details>
        <span className="leaf-node__preview">{node.clause}</span>
      </div>
    </li>
  )
}

export function PolicyTimeline() {
  const timelineRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = timelineRef.current
    if (!root) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-leaf-node]'))
    const readProgress = new Map<HTMLElement, number>()
    let frame = 0

    const draw = () => {
      frame = 0
      const viewport = window.innerHeight
      nodes.forEach((node) => {
        const { top, height } = node.getBoundingClientRect()
        const next = Math.min(1, Math.max(0, (viewport * .89 - top) / Math.max(height, 1)))
        const progress = Math.max(readProgress.get(node) ?? 0, next)
        readProgress.set(node, progress)
        node.style.setProperty('--leaf-progress', String(progress))
        if (progress > .19) node.dataset.revealed = 'true'
      })
    }

    const schedule = () => {
      if (!frame && !motion.matches) frame = window.requestAnimationFrame(draw)
    }

    const configure = () => {
      root.classList.toggle('leaf-timeline--animate', !motion.matches)
      schedule()
    }

    configure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    root.addEventListener('toggle', schedule, true)
    motion.addEventListener('change', configure)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      root.removeEventListener('toggle', schedule, true)
      motion.removeEventListener('change', configure)
    }
  }, [])

  let branchOffset = 0
  return (
    <section className="leaf-timeline" id="policy-timeline" ref={timelineRef} aria-labelledby="policy-timeline-title">
      {policyScenes.map((scene, index) => {
        const start = branchOffset
        branchOffset += scene.nodes.length
        return (
          <section className="leaf-scene" key={scene.title} aria-labelledby={index === 0 ? 'policy-timeline-title' : 'policy-timeline-continued'}>
            <header className="leaf-scene__header">
              <p>{index === 0 ? '追光与回响 · 政策脉络' : '追光与回响 · 保障与落实'}</p>
              <h2 id={index === 0 ? 'policy-timeline-title' : 'policy-timeline-continued'}>{scene.title}</h2>
            </header>
            <ol className="leaf-scene__nodes">
              {scene.nodes.map((node, nodeIndex) => <PolicyBranch key={node.id} node={node} index={start + nodeIndex} />)}
            </ol>
            {index === policyScenes.length - 1 && (
              <footer className="leaf-scene__footer">
                <p>这些文件记录制度安排。保障是否落实，要回到具体的服务现场。</p>
                <a href="#interview-tickets">{ticketTransitionText}<span aria-hidden="true"> ↓</span></a>
              </footer>
            )}
          </section>
        )
      })}
    </section>
  )
}
