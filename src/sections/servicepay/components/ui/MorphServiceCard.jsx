import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const lerp = (a, b, t) => a + (b - a) * t

function seg(x, a, b) {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

function springStep(x, v, target, omega, dt) {
  const d = x - target
  const c = v + omega * d
  const e = Math.exp(-omega * dt)
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e]
}

const lead = (p, k) => 1 - Math.pow(1 - clamp01(p), k)

function inkCut(y, h, fb) {
  const cut = Math.min(Math.max(fb - y, 0), h)
  return [h - cut, cut]
}

const R_OUT = 22
const INSET = 7
const R_IN = R_OUT - INSET
const OMEGA = 6

const MORPH_CSS = `
.rmc-card{position:relative;flex:none;width:100%;min-width:0;max-width:100%;overflow:hidden;border-radius:22px;contain:layout paint;isolation:isolate;background:#ffffff;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent;outline:none;cursor:pointer;box-shadow:0 24px 54px -22px rgba(17,24,39,.28),0 0 0 1px rgba(15,23,42,.08)}
.rmc-card *,.rmc-card *::before,.rmc-card *::after{box-sizing:border-box}
.rmc-card img{max-width:none}
.rmc-card:focus-visible{box-shadow:0 24px 54px -22px rgba(17,24,39,.28),0 0 0 2px #7c3aed}
.rmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}
.rmc-ghost-a{padding:18px 18px 18px;container-type:inline-size}
.rmc-ghost-a .rmc-head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.rmc-ghost-a .rmc-headtxt{flex:1;min-width:0}
.rmc-ghost-a .rmc-gtag{margin-top:auto;display:inline-flex;align-items:center}
.rmc-ghost-b{padding:7px;container-type:inline-size}
.rmc-ghost-b .rmc-gframe{flex:1 1 auto;min-height:110px}
.rmc-ghost-b .rmc-body{flex:none;padding:16px 14px 12px 14px}
.rmc-ghost-b .rmc-foot{display:flex;align-items:center;justify-content:flex-end;margin-top:16px}
.rmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;letter-spacing:-.025em;line-height:1.2}
.rmc-ghost-a .rmc-t{font-size:clamp(15px,5.2cqi,18.5px)}
.rmc-ghost-b .rmc-t{font-size:clamp(18px,6cqi,22px)}
.rmc-syn{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:13.5px;line-height:1.55;margin:10px 0 0;color:#4b5563;font-weight:400}
.rmc-tag-pill{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:500;letter-spacing:.01em;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.24);color:#f9fafb;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.rmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:12.5px;font-weight:500;line-height:1;white-space:nowrap}
.rmc-ghost-a .rmc-gbtn{height:34px;padding:0 15px}
.rmc-ghost-b .rmc-gbtn{height:38px;padding:0 18px}
.rmc-live{position:absolute;left:0;top:0;will-change:transform}
.rmc-ink>span{display:block}
.rmc-ink>.rmc-inkd{position:absolute;left:0;top:0;width:100%}
.rmc-inkl .rmc-t{color:#f9fafb}
.rmc-inkd .rmc-t{color:#111315}
.rmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:#141619;z-index:0}
.rmc-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 45%;display:block;user-select:none;-webkit-user-drag:none}
.rmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(8,10,14,.64) 0%,rgba(8,10,14,.08) 42%,rgba(8,10,14,.76) 100%)}
.rmc-btn{position:absolute;left:0;top:0;border:0;padding:0;border-radius:999px;cursor:pointer;font:inherit;font-size:12.5px;font-weight:500;line-height:1;white-space:nowrap;display:grid;place-items:center;overflow:hidden;background:none;z-index:3}
.rmc-btn>.rmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(255,255,255,.36),inset 0 1px 0 rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}
.rmc-btn>.rmc-solid{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#f5f3ff 0%,#ede9fe 100%);box-shadow:inset 0 1px 0 #ffffff,inset 0 0 0 1px rgba(124,58,237,.18)}
.rmc-btn>.rmc-bl{position:absolute;inset:0;display:grid;place-items:center}
.rmc-btn>.rmc-bl-l{color:#ffffff}
.rmc-btn>.rmc-bl-d{color:#5b21b6}
.rmc-btn:focus-visible{outline:2px solid #7c3aed;outline-offset:2px}
.rmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 10px 22px -8px rgba(109,40,217,.3);z-index:2}
`

export default function MorphServiceCard({
  title,
  description,
  image,
  imageAlt,
  badge,
  ctaLabel = 'Explore',
  height = '430px',
}) {
  const cardRef = useRef(null)
  const ghostA = useRef(null)
  const ghostB = useRef(null)
  const live = useRef({
    frame: null,
    scrim: null,
    title: null,
    btn: null,
    btnShadow: null,
    glass: null,
    solid: null,
    labelL: null,
    labelD: null,
    syn: null,
    tag: null,
  })
  const geo = useRef(null)
  const anim = useRef({ m: 0, mv: 0, raf: 0, last: 0, reduced: false })
  const targetM = useRef(0)

  const [hovered, setHovered] = useState(false)
  const [focusOpen, setFocusOpen] = useState(false)
  const [tapped, setTapped] = useState(false)
  const isOpen = hovered || focusOpen || tapped

  const draw = useCallback(() => {
    const g = geo.current
    const L = live.current
    const card = cardRef.current
    if (!g || !card) return

    const m = seg(anim.current.m, 0, 1)
    const mf = lead(m, 1.5)
    const mt = lead(m, 2.4)
    const mb = lead(m, 3)

    const at = (p, k) => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    })

    const place = (el, b) => {
      el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`
    }

    const ink = (el, b, fb) => {
      const c = inkCut(b.y, b.h, fb)
      const l = el.children[0]
      const d = el.children[1]
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`
    }

    const f = at(g.frame, mf)
    const fb = f.y + f.h
    if (L.frame) {
      place(L.frame, f)
      L.frame.style.width = `${f.w}px`
      L.frame.style.height = `${f.h}px`
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`
    }

    if (L.scrim) {
      L.scrim.style.opacity = String(1 - seg(m, 0, 0.55))
    }

    const t = at(g.title, mt)
    if (L.title) {
      place(L.title, t)
      L.title.style.width = `${t.w + 2}px`
      L.title.style.fontSize = `${lerp(g.titleFont[0], g.titleFont[1], mt)}px`
      ink(L.title, t, fb)
    }

    const b = at(g.btn, mb)
    const cut = inkCut(b.y, b.h, fb)
    if (L.btn) {
      place(L.btn, b)
      L.btn.style.width = `${b.w}px`
      L.btn.style.height = `${b.h}px`
    }
    if (L.btnShadow) {
      place(L.btnShadow, b)
      L.btnShadow.style.width = `${b.w}px`
      L.btnShadow.style.height = `${b.h}px`
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1))
    }

    const top = `inset(0 0 ${cut[0]}px 0)`
    const bottom = `inset(${cut[1]}px 0 0 0)`
    if (L.glass) L.glass.style.clipPath = top
    if (L.labelL) L.labelL.style.clipPath = top
    if (L.solid) L.solid.style.clipPath = bottom
    if (L.labelD) L.labelD.style.clipPath = bottom

    if (L.tag) {
      place(L.tag, g.tag)
      L.tag.style.opacity = String(1 - seg(m, 0, 0.25))
    }

    const syn = seg(m, 0.8, 1)
    if (L.syn) {
      L.syn.style.transform = `translate3d(${g.synopsis.x}px,${g.synopsis.y + (1 - syn) * 8}px,0)`
      L.syn.style.width = `${g.synopsis.w}px`
      L.syn.style.opacity = String(syn)
    }
  }, [])

  const measure = useCallback(() => {
    const card = cardRef.current
    const A = ghostA.current
    const B = ghostB.current
    if (!card || !A || !B) return
    const cr = card.getBoundingClientRect()
    const r = (el) => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 }
      const q = el.getBoundingClientRect()
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height }
    }
    const q = (root, sel) => root.querySelector(sel)
    const tA = q(A, '.rmc-t')
    const tB = q(B, '.rmc-t')
    geo.current = {
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, '.rmc-gframe'))],
      title: [r(tA), r(tB)],
      titleFont: [
        tA ? parseFloat(getComputedStyle(tA).fontSize) : 18.5,
        tB ? parseFloat(getComputedStyle(tB).fontSize) : 22,
      ],
      btn: [r(q(A, '.rmc-gbtn')), r(q(B, '.rmc-gbtn'))],
      tag: r(q(A, '.rmc-gtag')),
      synopsis: r(q(B, '.rmc-syn')),
    }
    draw()
  }, [draw])

  const kick = useCallback(() => {
    const st = anim.current
    if (st.raf) return
    st.last = 0
    const step = (now) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60
      st.last = now
      const tg = targetM.current
      if (st.reduced) {
        st.m = tg
        st.mv = 0
      } else {
        const [nm, nmv] = springStep(st.m, st.mv, tg, OMEGA, dt)
        st.m = nm
        st.mv = nmv
      }
      const settled = Math.abs(st.m - tg) < 5e-4 && Math.abs(st.mv) < 5e-3
      if (settled) {
        st.m = tg
        st.mv = 0
      }
      draw()
      st.raf = settled ? 0 : requestAnimationFrame(step)
    }
    st.raf = requestAnimationFrame(step)
  }, [draw])

  useEffect(() => {
    targetM.current = isOpen ? 1 : 0
    kick()
  }, [isOpen, kick])

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMq = () => {
      anim.current.reduced = mq.matches
    }
    onMq()
    mq.addEventListener('change', onMq)
    measure()

    const ro = new ResizeObserver(() => measure())
    if (cardRef.current) ro.observe(cardRef.current)
    for (const gh of [ghostA.current, ghostB.current]) {
      if (gh) {
        gh.querySelectorAll('.rmc-t,.rmc-gbtn,.rmc-syn,.rmc-gframe,.rmc-gtag').forEach((el) =>
          ro.observe(el)
        )
      }
    }

    let alive = true
    const onFonts = () => {
      if (alive) measure()
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(onFonts)
    }

    const st = anim.current
    return () => {
      alive = false
      ro.disconnect()
      mq.removeEventListener('change', onMq)
      if (st.raf) cancelAnimationFrame(st.raf)
      st.raf = 0
    }
  }, [measure])

  useEffect(() => {
    if (!tapped) return
    const onDown = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setTapped(false)
      }
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [tapped])

  const stop = (e) => e.stopPropagation()
  const L = live.current

  return (
    <div
      ref={cardRef}
      className="rmc-card"
      style={{ height }}
      tabIndex={0}
      role="group"
      aria-label={title}
      data-open={isOpen ? 'true' : 'false'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false)
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'mouse') return
        if (e.target.closest('button')) return
        setTapped((v) => !v)
      }}
      onFocus={(e) => {
        let visible = false
        try {
          visible = e.target.matches(':focus-visible')
        } catch {
          visible = true
        }
        if (visible) setFocusOpen(true)
      }}
      onBlur={(e) => {
        if (!cardRef.current || !cardRef.current.contains(e.relatedTarget)) {
          setFocusOpen(false)
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setFocusOpen(false)
          setTapped(false)
        }
      }}
    >
      <style>{MORPH_CSS}</style>

      {/* Ghost Face A (Rest dark state) */}
      <div ref={ghostA} className="rmc-ghost rmc-ghost-a" aria-hidden="true">
        <div className="rmc-head">
          <div className="rmc-headtxt">
            <span className="rmc-t">{title}</span>
          </div>
          <span className="rmc-gbtn">{ctaLabel}</span>
        </div>
        {badge ? (
          <div className="rmc-gtag">
            <span className="rmc-tag-pill">{badge}</span>
          </div>
        ) : (
          <div className="rmc-gtag" />
        )}
      </div>

      {/* Ghost Face B (Hovered/Expanded light state) */}
      <div ref={ghostB} className="rmc-ghost rmc-ghost-b" aria-hidden="true">
        <div className="rmc-gframe" />
        <div className="rmc-body">
          <span className="rmc-t">{title}</span>
          <p className="rmc-syn">{description}</p>
          <div className="rmc-foot">
            <span className="rmc-gbtn">{ctaLabel}</span>
          </div>
        </div>
      </div>

      {/* Live animated layers */}
      <div
        className="rmc-frame"
        ref={(el) => {
          L.frame = el
        }}
      >
        <img
          className="rmc-slide"
          src={image}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          draggable={false}
        />
        <div
          className="rmc-scrim"
          ref={(el) => {
            L.scrim = el
          }}
        />
      </div>

      <div
        className="rmc-live rmc-ink"
        ref={(el) => {
          L.title = el
        }}
        style={{ zIndex: 2 }}
      >
        <span className="rmc-inkl">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
        <span className="rmc-inkd" aria-hidden="true">
          <span className="rmc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
      </div>

      {badge ? (
        <div
          className="rmc-live"
          ref={(el) => {
            L.tag = el
          }}
          style={{ zIndex: 2 }}
        >
          <span className="rmc-tag-pill">{badge}</span>
        </div>
      ) : null}

      <p
        className="rmc-live rmc-syn"
        ref={(el) => {
          L.syn = el
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {description}
      </p>

      <div
        className="rmc-btnshadow"
        ref={(el) => {
          L.btnShadow = el
        }}
        aria-hidden="true"
      />
      <button
        type="button"
        className="rmc-btn"
        ref={(el) => {
          L.btn = el
        }}
        onClick={() => {
          setTapped((v) => !v)
        }}
        onPointerUp={stop}
      >
        <span
          className="rmc-glass"
          ref={(el) => {
            L.glass = el
          }}
        />
        <span
          className="rmc-solid"
          ref={(el) => {
            L.solid = el
          }}
        />
        <span
          className="rmc-bl rmc-bl-l"
          ref={(el) => {
            L.labelL = el
          }}
        >
          {ctaLabel}
        </span>
        <span
          className="rmc-bl rmc-bl-d"
          ref={(el) => {
            L.labelD = el
          }}
          aria-hidden="true"
        >
          {ctaLabel}
        </span>
      </button>
    </div>
  )
}
