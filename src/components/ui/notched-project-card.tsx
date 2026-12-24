"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * NotchedProjectCard
 *
 * A project card whose cover has a rounded notch bitten out of its
 * bottom-right corner, with the "open" arrow nested inside it. The cut is
 * concentric with the arrow disc, and filleted where it meets the cover's
 * edges, so the cover curves into it instead of ending on a point.
 *
 * The notch is drawn by three layers painted in the colour of the surface
 * BEHIND the card (`surface`, white by default). Put the card on a different
 * background and pass that colour, or the notch shows.
 *
 * Adapted for FeonkPay: theme tokens (muted / secondary / primary) are replaced
 * with the FeonkPay palette, since this project has no shadcn theme variables.
 */

export interface NotchedProjectCardProps {
  href: string;
  title: string;
  description?: string;
  /** cover photograph */
  image: string;
  imageAlt?: string;
  /** a pill at the top of the cover, e.g. the year */
  badge?: string;
  tags?: string[];
  /** a product screen over the photo (transparent PNG/WebP works best) */
  screen?: { src: string; alt: string; className?: string };
  /** a dark wash between the photo and the screen, 0 to 1 */
  dim?: number;
  monochrome?: boolean;
  /** the colour behind the card; the notch is painted in it */
  surface?: string;
  /** the arrow disc's fill on hover (any CSS colour); defaults to FeonkPay violet */
  accent?: string;
  /** the arrow's colour on that fill; pick one that contrasts with `accent` */
  accentForeground?: string;
  /** vertical scroll parallax travel in px (set 0 to disable); default 30 */
  parallax?: number;
  className?: string;
}

const DISC = 64; // the arrow disc, px
const BLOCK = 80; // the notch block, px (radius = BLOCK - DISC / 2)
const FILLET = 28; // the curve where the cut meets the cover's edges, px

export function NotchedProjectCard({
  href,
  title,
  description,
  image,
  imageAlt = "",
  badge,
  tags = [],
  screen,
  dim = screen ? 0.45 : 0,
  monochrome = false,
  surface = "#ffffff",
  accent,
  accentForeground = "#ffffff",
  parallax = 30,
  className,
}: NotchedProjectCardProps) {
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const parallaxRef = React.useRef<HTMLDivElement | null>(null);
  const pointerOffset = React.useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const frame = frameRef.current;
    const layer = parallaxRef.current;
    if (!frame || !layer || parallax <= 0) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let visible = false;
    let raf = 0;
    let curY = 0;
    let curX = 0;

    const tick = () => {
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const center = rect.top + rect.height * 0.5;
      const progress = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));

      const targetY = progress * parallax + pointerOffset.current.y;
      const targetX = pointerOffset.current.x;

      curY += (targetY - curY) * 0.14;
      curX += (targetX - curX) * 0.14;

      layer.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;

      if (visible || Math.abs(targetY - curY) > 0.15 || Math.abs(targetX - curX) > 0.15) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) startLoop();
      },
      { rootMargin: "140px 0px" },
    );
    io.observe(frame);

    const onScroll = () => {
      if (visible) startLoop();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [parallax]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (parallax <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerOffset.current = { x: -nx * 10, y: -ny * 8 };
  };

  const handlePointerLeave = () => {
    pointerOffset.current = { x: 0, y: 0 };
  };

  const tone = monochrome
    ? "grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0"
    : "transition-transform duration-500 ease-out";

  return (
    <a
      href={href}
      className={cn(
        "group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[#7D3BED] focus-visible:ring-offset-4 focus-visible:ring-offset-white",
        className,
      )}
    >
      <div className="relative">
        {/* the cover */}
        <div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#F1EEF9]"
        >
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -inset-x-[3%] -top-[14%] h-[128%] will-change-transform"
          >
            <img
              src={image}
              alt={screen ? "" : imageAlt}
              className={cn(
                "h-full w-full object-cover",
                tone,
                !screen && "group-hover:scale-[1.05]",
              )}
            />
          </div>
          {dim > 0 && (
            <div aria-hidden className="absolute inset-0" style={{ backgroundColor: `rgb(0 0 0 / ${dim})` }} />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={cn(
                "absolute bottom-0 right-0 w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(0,0,0,0.5)] group-hover:scale-[1.07]",
                tone,
                screen.className,
              )}
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
              <span className="rounded-full border border-white/40 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
        </div>

        {/* the notch: a block with a concave corner, and a fillet at each
            end where the cut meets the cover's right and bottom edges */}
        <div
          aria-hidden
          className="absolute bottom-0 right-0"
          style={{ width: BLOCK, height: BLOCK, borderTopLeftRadius: BLOCK - DISC / 2, background: surface }}
        />
        {[
          { bottom: BLOCK, right: 0 },
          { bottom: 0, right: BLOCK },
        ].map((pos, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute"
            style={{
              ...pos,
              width: FILLET,
              height: FILLET,
              background: `radial-gradient(circle at top left, transparent ${FILLET - 0.5}px, ${surface} ${FILLET}px)`,
            }}
          />
        ))}

        {/* the arrow, nested in the notch */}
        <span
          aria-hidden
          className={cn(
            "absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-[#F1EEF9] text-[#1D1036] transition-[background-color,color,scale] duration-300 group-hover:scale-105",
            accent
              ? "group-hover:bg-[var(--card-accent)] group-hover:text-[var(--card-accent-fg)]"
              : "group-hover:bg-[#7D3BED] group-hover:text-white",
          )}
          style={
            {
              width: DISC,
              height: DISC,
              "--card-accent": accent,
              "--card-accent-fg": accentForeground,
            } as React.CSSProperties
          }
        >
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#1D1036]">{title}</h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-[#5E5871]">{description}</p>}
      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <li
              key={`${t}-${i}`}
              className="rounded-md bg-[#F1EEF9] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1D1036]"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}

export default NotchedProjectCard;
