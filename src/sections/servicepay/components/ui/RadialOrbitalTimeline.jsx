import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Link2 } from 'lucide-react'
import brandLogoImg from '../../assets/brand-logo.png'

export default function RadialOrbitalTimeline({ timelineData }) {
  const [expandedId, setExpandedId] = useState(null)
  const [rotationAngle, setRotationAngle] = useState(0)
  const [autoRotate, setAutoRotate] = useState(true)
  const [orbitRadius, setOrbitRadius] = useState(272)
  const containerRef = useRef(null)
  const orbitRef = useRef(null)

  useEffect(() => {
    const updateRadius = () => {
      setOrbitRadius(window.innerWidth < 640 ? 155 : 272)
    }
    updateRadius()
    window.addEventListener('resize', updateRadius)
    return () => window.removeEventListener('resize', updateRadius)
  }, [])

  useEffect(() => {
    if (!autoRotate) return undefined
    let rafId = 0
    let last = 0
    const step = (now) => {
      if (last) {
        const dt = Math.min((now - last) / 1000, 0.05)
        setRotationAngle((prev) => (prev + dt * 7.5) % 360)
      }
      last = now
      rafId = requestAnimationFrame(step)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [autoRotate])

  const activeItem = timelineData.find((item) => item.id === expandedId) || null
  const relatedIds = activeItem ? activeItem.relatedIds : []

  const handleBackgroundClick = (e) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedId(null)
      setAutoRotate(true)
    }
  }

  const toggleItem = (id) => {
    if (expandedId === id) {
      setExpandedId(null)
      setAutoRotate(true)
      return
    }

    const nodeIndex = timelineData.findIndex((item) => item.id === id)
    if (nodeIndex !== -1) {
      const targetAngle = (nodeIndex / timelineData.length) * 360
      setRotationAngle(270 - targetAngle)
    }
    setExpandedId(id)
    setAutoRotate(false)
  }

  const calculateNodePosition = (index, total) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360
    const radian = (angle * Math.PI) / 180
    const x = orbitRadius * Math.cos(radian)
    const y = orbitRadius * Math.sin(radian)
    const zIndex = Math.round(100 + 50 * Math.cos(radian))
    const opacity = Math.max(0.52, Math.min(1, 0.52 + 0.48 * ((1 + Math.sin(radian)) / 2)))
    return { x, y, zIndex, opacity }
  }

  return (
    <div
      ref={containerRef}
      className="rot-container"
      onClick={handleBackgroundClick}
      role="region"
      aria-label="Additional counter services timeline"
    >
      <div className="rot-ambient-glow" aria-hidden="true" />

      <div ref={orbitRef} className="rot-orbit-stage">
        {/* Center Circular Logo Hub */}
        <div className="rot-center-orb">
          <div className="rot-ping rot-ping-1" aria-hidden="true" />
          <div className="rot-ping rot-ping-2" aria-hidden="true" />
          <img
            src={brandLogoImg}
            alt="ServicePay logo"
            className="rot-center-logo"
            draggable={false}
          />
        </div>

        {/* Orbital Track Ring */}
        <div
          className="rot-ring"
          style={{
            width: `${orbitRadius * 2}px`,
            height: `${orbitRadius * 2}px`,
          }}
          aria-hidden="true"
        />

        {/* Orbiting Service Nodes */}
        {timelineData.map((item, index) => {
          const pos = calculateNodePosition(index, timelineData.length)
          const isExpanded = expandedId === item.id
          const isRelated = relatedIds.includes(item.id)
          const Icon = item.icon

          return (
            <div
              key={item.id}
              className={`rot-node-wrap ${autoRotate ? '' : 'rot-node-smooth'}`}
              style={{
                transform: `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0)`,
                zIndex: isExpanded ? 240 : pos.zIndex,
                opacity: isExpanded ? 1 : pos.opacity,
              }}
              onClick={(e) => {
                e.stopPropagation()
                toggleItem(item.id)
              }}
            >
              {isRelated ? <span className="rot-node-pulse" aria-hidden="true" /> : null}

              <button
                type="button"
                className={`rot-node-btn ${isExpanded ? 'rot-node-active' : ''} ${
                  isRelated ? 'rot-node-related' : ''
                }`}
                aria-expanded={isExpanded}
                aria-label={item.title}
              >
                <Icon size={22} strokeWidth={2} />
              </button>

              <span className={`rot-node-label ${isExpanded ? 'rot-node-label-active' : ''}`}>
                {item.title}
              </span>

              {isExpanded ? (
                <div
                  className="rot-detail-card"
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-label={item.title}
                >
                  <div className="rot-connector" aria-hidden="true" />
                  <h3 className="rot-card-title">{item.title}</h3>
                  <p className="rot-card-desc">{item.content}</p>

                  {item.relatedIds.length > 0 ? (
                    <div className="rot-related-block">
                      <div className="rot-related-head">
                        <Link2 size={12} />
                        <span>Connected Services</span>
                      </div>
                      <div className="rot-related-list">
                        {item.relatedIds.map((relId) => {
                          const relItem = timelineData.find((entry) => entry.id === relId)
                          if (!relItem) return null
                          return (
                            <button
                              key={relId}
                              type="button"
                              className="rot-related-chip"
                              onClick={(e) => {
                                e.stopPropagation()
                                toggleItem(relId)
                              }}
                            >
                              <span>{relItem.title}</span>
                              <ArrowRight size={11} />
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
