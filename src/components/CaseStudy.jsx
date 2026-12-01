import { useRef, useState } from 'react'
import { PROJECTS } from '../data'
import styles from './CaseStudy.module.css'

export default function CaseStudy() {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStart = useRef(null)
  const lastTouchAt = useRef(0)
  const wheelDistance = useRef(0)
  const wheelTimer = useRef(null)

  const advance = () => {
    setActiveIndex((index) => Math.min(PROJECTS.length - 1, index + 1))
  }

  const startSwipe = (x, y) => {
    touchStart.current = { x, y }
  }

  const endSwipe = (x, y) => {
    if (!touchStart.current) return
    const deltaX = x - touchStart.current.x
    const deltaY = Math.abs(y - touchStart.current.y)
    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > deltaY * 1.2) {
      advance()
    }
    touchStart.current = null
  }

  const handleTouchStart = (event) => {
    const touch = event.changedTouches[0]
    lastTouchAt.current = Date.now()
    startSwipe(touch.clientX, touch.clientY)
  }

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches[0]
    endSwipe(touch.clientX, touch.clientY)
  }

  const handleMouseDown = (event) => {
    if (event.button !== 0 || Date.now() - lastTouchAt.current < 800) return
    startSwipe(event.clientX, event.clientY)
  }

  const handleMouseUp = (event) => {
    if (Date.now() - lastTouchAt.current < 800) return
    endSwipe(event.clientX, event.clientY)
  }

  const handleWheel = (event) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.2) return
    event.preventDefault()
    wheelDistance.current += Math.abs(event.deltaX)
    window.clearTimeout(wheelTimer.current)
    wheelTimer.current = window.setTimeout(() => {
      if (wheelDistance.current > 24) advance()
      wheelDistance.current = 0
    }, 140)
  }

  return (
    <section className={`section ${styles.section}`} aria-labelledby="case-study-title">
      <p className="section-label">A closer look</p>

      <div className={styles.viewport} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null }} onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} onWheel={handleWheel}>
        <div className={styles.track} style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {PROJECTS.map((item, index) => {
            const host = new URL(item.href).hostname
            const stack = item.stack.flatMap(({ tools }) => tools)
            return (
              <article className={styles.caseStudy} key={item.name} aria-label={`${item.name}, project ${index + 1} of ${PROJECTS.length}`}>
                <div className={styles.visual}>
                  <div className={styles.browserBar}><span /><span /><span /><small>{host}</small></div>
                  <iframe
                    src={item.href}
                    title={`${item.name} live project preview`}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className={styles.content}>
                  <p className={styles.type}>{item.type} · Full stack</p>
                  <h2 id={index === activeIndex ? 'case-study-title' : undefined}>{item.name}</h2>
                  <p className={styles.summary}>{item.desc}</p>
                  <div className={styles.detail}>
                    <h3>The problem I worked through</h3>
                    <p>{item.challenge}</p>
                  </div>
                  <div className={styles.detail}>
                    <h3>What I built</h3>
                    <ul>{item.work.slice(0, 4).map((workItem) => <li key={workItem}>{workItem}</li>)}</ul>
                  </div>
                  <p className={styles.stack}><strong>Stack</strong> {stack.join(' · ')}</p>
                  <a className={styles.link} href={item.href} target="_blank" rel="noopener noreferrer">Explore {item.name} <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
