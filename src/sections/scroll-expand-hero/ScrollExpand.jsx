'use client';

import { useCallback, useEffect, useRef } from 'react';

import './ScrollExpand.css';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

const ScrollExpand = ({
  src = '',
  mediaType = 'image',
  customMedia = null,
  poster = '',
  alt = '',
  title = '',
  scrollHint = '',
  logoSrc = '',
  logoAlt = '',
  startShape = 'rect',
  startWidth = 42,
  startHeight = 58,
  endWidth = 100,
  endHeight = 100,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  onRevealChange,
  children,
  className = '',
  style,
  ...rest
}) => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const mediaRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);
  const scrimRef = useRef(null);
  const hintRef = useRef(null);
  const logoRef = useRef(null);

  const metricsRef = useRef({
    stageH: 0,
    startW: startWidth,
    startH: startHeight,
    startR: startRadius
  });

  const revealedRef = useRef(false);
  const onRevealChangeRef = useRef(onRevealChange);
  useEffect(() => {
    onRevealChangeRef.current = onRevealChange;
  }, [onRevealChange]);

  const propsRef = useRef({});
  useEffect(() => {
    propsRef.current = {
      startShape,
      startWidth,
      startHeight,
      endWidth,
      endHeight,
      startRadius,
      endRadius,
      mediaZoom,
      scrollDistance,
      holdDistance,
      smoothing,
      overlayScrim,
      useWindowScroll,
      enabled
    };
  });

  const applyProgress = useCallback(p => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;
    const m = metricsRef.current;

    const e = smoothstep(0, 1, p);

    const w = m.startW + (c.endWidth - m.startW) * e;
    const h = m.startH + (c.endHeight - m.startH) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = m.startR + (c.endRadius - m.startR) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    const zoom = c.mediaZoom + (1 - c.mediaZoom) * e;
    if (c.startShape === 'circle' && m.stageH > 0) {
      const topEdgeShift = -(c.endHeight / 200) * m.stageH * e;
      media.style.transform = `translate3d(0, ${topEdgeShift}px, 0) scale(${zoom})`;
    } else {
      media.style.transform = `scale(${zoom})`;
    }

    if (logoRef.current && m.stageH > 0) {
      const deltaY = (c.endHeight / 200) * m.stageH * e - 4 * e;
      logoRef.current.style.transform = `translate3d(-50%, calc(-50% + ${deltaY}px), 0)`;
    }

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const rev = smoothstep(0.24, 0.78, p);
      const inn = smoothstep(0.24, 0.44, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.setProperty('--se-reveal', `${rev}`);
      overlayRef.current.style.pointerEvents = p >= 0.58 ? 'auto' : 'none';
    }

    if (onRevealChangeRef.current) {
      if (!revealedRef.current && p >= 0.44) {
        revealedRef.current = true;
        onRevealChangeRef.current(true);
      } else if (revealedRef.current && p < 0.16) {
        revealedRef.current = false;
        onRevealChangeRef.current(false);
      }
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    propsRef.current = {
      startShape,
      startWidth,
      startHeight,
      endWidth,
      endHeight,
      startRadius,
      endRadius,
      mediaZoom,
      scrollDistance,
      holdDistance,
      smoothing,
      overlayScrim,
      useWindowScroll,
      enabled
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;
    let lastTime = 0;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      const w = root.clientWidth || stageH;
      stage.style.setProperty('--se-title-size', `${clamp(w * 0.075, 20, 84)}px`);

      if (c.startShape === 'circle') {
        const d = Math.min(w * 0.72, stageH * 0.78);
        metricsRef.current = {
          stageH,
          startW: (d / w) * 100,
          startH: (d / stageH) * 100,
          startR: d / 2
        };
        stage.style.setProperty('--se-hint-bottom', `calc(${(stageH - d) / 2}px + 1.5rem)`);
      } else {
        metricsRef.current = {
          stageH,
          startW: c.startWidth,
          startH: c.startHeight,
          startR: c.startRadius
        };
        stage.style.setProperty('--se-hint-bottom', '1.25rem');
      }
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = now => {
      const c = propsRef.current;
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-dt / c.smoothing);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.00008) {
        current = target;
        running = false;
        lastTime = 0;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
    };
  }, [
    applyProgress,
    useWindowScroll,
    startShape,
    startWidth,
    startHeight,
    endWidth,
    endHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    enabled
  ]);

  const mediaClassName = `scroll-expand__media ${startShape === 'circle' ? 'scroll-expand__media--tall' : ''}`.trim();
  const media = customMedia ? (
    <div ref={mediaRef} className={mediaClassName} aria-hidden="true">
      {customMedia}
    </div>
  ) : mediaType === 'video' ? (
      <video
        ref={mediaRef}
        className={mediaClassName}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      <img
        ref={mediaRef}
        className={mediaClassName}
        src={src}
        alt={alt}
        draggable={false}
      />
    );

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${useWindowScroll ? '' : 'scroll-expand--scroller'} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            ) : null}
          </div>
          {logoSrc ? (
            <div ref={logoRef} className="scroll-expand__logo">
              <img src={logoSrc} alt={logoAlt} draggable={false} />
            </div>
          ) : null}
          {title ? (
            <div ref={titleRef} className="scroll-expand__title">
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint">
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;
