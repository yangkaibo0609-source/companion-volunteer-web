import { useEffect, useRef, useState } from 'react'
import { policyScenes, type PolicyNode } from '../../data/policyTimeline'
import watercolor from '../../assets/story/watercolor-bg.png'
import './competition.css'

const outline = 'M536 42 C484 97 380 106 273 188 C169 268 128 387 156 501 C183 618 304 708 452 716 C605 757 744 643 784 506 C836 329 725 170 536 42 Z'
const stem = 'M463 762 C451 669 505 604 487 519 C466 442 468 377 510 299 C548 224 554 133 536 42'
const branches = [
  'M537 224 Q597 208 643 229',
  'M508 303 Q413 270 321 299',
  'M481 372 Q608 322 710 368',
  'M472 434 Q359 392 256 437',
  'M485 510 Q602 449 732 499',
  'M490 576 Q381 518 244 543',
  'M475 646 Q570 590 663 616',
]
const offshoots = 'M602 218 Q618 191 617 158 M574 217 Q602 260 665 267 M431 284 Q397 237 365 221 M367 289 Q341 333 273 348 M627 348 Q663 301 697 295 M569 354 Q614 397 685 405 M388 416 Q340 365 309 353 M316 420 Q305 464 245 479 M602 475 Q651 425 722 437 M555 483 Q603 533 693 549 M410 545 Q358 491 311 483 M333 536 Q316 575 260 589 M570 611 Q607 566 663 572 M520 622 Q542 669 615 673'
const policyNodes = policyScenes.flatMap((scene) => scene.nodes)

function LeafSpecimen() {
  return (
    <svg className="policy-leaf__plate" viewBox="0 0 920 780" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="specimen-outline"><path d={outline} /></clipPath>
        <radialGradient id="specimen-wash" cx=".43" cy=".39" r=".7">
          <stop stopColor="#edf0ba" />
          <stop offset=".58" stopColor="#cbd18b" />
          <stop offset="1" stopColor="#7f9a53" />
        </radialGradient>
        <filter id="specimen-bloom" x="-.15" y="-.15" width="1.3" height="1.3">
          <feGaussianBlur stdDeviation="25" />
        </filter>
      </defs>
      <path className="policy-leaf__edge" d={outline} fill="url(#specimen-wash)" />
      <g clipPath="url(#specimen-outline)">
        <image href={watercolor} width="920" height="780" preserveAspectRatio="xMidYMid slice" opacity=".65" style={{ mixBlendMode: 'multiply' }} />
        <g filter="url(#specimen-bloom)" opacity=".29">
          <path d="M170 426Q260 565 393 684Q227 648 153 546Z" fill="#426d36" />
          <path d="M757 374Q731 574 581 690Q765 635 818 512Z" fill="#557f3e" />
          <path d="M540 104Q489 238 358 311Q456 263 589 215Z" fill="#fbdb88" />
        </g>
        <path className="policy-leaf__offshoots" d={offshoots} />
      </g>
      <path className="policy-leaf__stem" pathLength="1" d={stem} />
      {branches.map((draw, index) => (
        <path key={draw} className={policyNodes[index].track === '志愿者保障' ? 'policy-leaf__branch is-warm' : 'policy-leaf__branch'} data-branch={index} pathLength="1" d={draw} />
      ))}
    </svg>
  )
}

export function PolicyTimeline() {
  const specimen = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState<PolicyNode | null>(null)
  const [highlight, setHighlight] = useState<number | null>(null)

  useEffect(() => {
    const stage = specimen.current
    if (!stage || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      stage.classList.add('is-growing')
      observer.disconnect()
    }, { threshold: .12 })
    stage.classList.add('will-grow')
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  const openPolicy = (node: PolicyNode, button: HTMLButtonElement) => {
    opener.current = button
    setActive(node)
    dialog.current?.showModal()
  }

  return (
    <section className="policy-leaf" id="policy-timeline" aria-labelledby="policy-leaf-title">
      <header className="policy-leaf__header">
        <p>政策脉络</p>
        <h2 id="policy-leaf-title">支持如何生长</h2>
        <p>从家庭照护、康复与教育，到志愿服务的培训和保障。</p>
      </header>
      <div className="policy-leaf__specimen" ref={specimen} data-highlight={highlight ?? undefined}>
        <LeafSpecimen />
        <ol className="policy-leaf__nodes">
          {policyNodes.map((node, index) => (
            <li key={node.id} id={'policy-' + node.id} data-node={index}>
              <button type="button" aria-haspopup="dialog" onClick={(event) => openPolicy(node, event.currentTarget)}
                onMouseEnter={() => setHighlight(index)} onMouseLeave={() => setHighlight(null)}
                onFocus={() => setHighlight(index)} onBlur={() => setHighlight(null)}>
                <strong>{node.dateLabel}</strong>
                <span>{node.shortName}{node.update && <small>采访后的报道更新</small>}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <dialog className="policy-leaf__detail" ref={dialog} aria-labelledby="policy-detail-title"
        onClose={() => { setActive(null); opener.current?.focus({ preventScroll: true }) }}>
        {active && <>
          <form method="dialog"><button type="submit" aria-label="关闭政策详情">×</button></form>
          <p>{active.dateLabel}年 · {active.track}</p>
          <h3 id="policy-detail-title">{active.name}</h3>
          <dl>
            <dt>发文机关</dt><dd>{active.organization}</dd>
            <dt>日期</dt><dd>{active.dates}</dd>
            {active.code && <><dt>文号</dt><dd>{active.code}</dd></>}
            <dt>条款摘要</dt><dd>{active.clause}</dd>
            <dt>编辑解读</dt><dd>{active.interpretation}</dd>
          </dl>
          <a href={active.url} target="_blank" rel="noreferrer">查阅官方原文 ↗</a>
        </>}
      </dialog>
    </section>
  )
}
