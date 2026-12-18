import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const COUNT = 56;

interface P {
  x: number;
  y: number;
  r: number;
  sp: number;
  ph: number;
  a: number;
  ci: number;
}

/**
 * Drifting glowing particles behind every slide. The mood follows the act:
 * calm bubbles, a flowing stream, red-tinged drift, then bright rising light.
 */
export function AmbientBackground({ act, converge }: { act: number; converge: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const actRef = useRef(act);
  actRef.current = act;
  const convergeUntil = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (converge > 0) convergeUntil.current = performance.now() + 1300;
  }, [converge]);

  useEffect(() => {
    const canvas = ref.current;
    if (reduce || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const css = getComputedStyle(document.documentElement);
    const token = (name: string) => css.getPropertyValue(name).trim();
    const palettes: Record<number, string[]> = {
      1: [token("--o2"), token("--co2")],
      2: [token("--o2"), token("--co2"), token("--taxi")],
      3: [token("--coral"), token("--taxi"), token("--steel")],
      4: [token("--co2"), token("--foreground"), token("--sun")],
    };
    const sprites = new Map<string, HTMLCanvasElement>();
    const sprite = (color: string) => {
      let s = sprites.get(color);
      if (!s) {
        s = document.createElement("canvas");
        s.width = s.height = 64;
        const g = s.getContext("2d");
        if (g) {
          const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
          try {
            grad.addColorStop(0, color);
          } catch {
            grad.addColorStop(0, "white");
          }
          grad.addColorStop(1, "transparent");
          g.fillStyle = grad;
          g.fillRect(0, 0, 64, 64);
        }
        sprites.set(color, s);
      }
      return s;
    };

    const ps: P[] = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 6 + Math.random() * 26,
      sp: 0.4 + Math.random() * 0.9,
      ph: Math.random() * Math.PI * 2,
      a: 0.12 + Math.random() * 0.3,
      ci: i,
    }));

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
    };
    resize();

    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const mode = actRef.current;
      const pulling = now < convergeUntil.current;
      const palette = palettes[mode] ?? palettes[1] ?? [];
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (pulling) {
          p.x += (0.5 - p.x) * 3.2 * dt;
          p.y += (0.5 - p.y) * 3.2 * dt;
        } else if (mode === 2) {
          p.x += p.sp * 0.085 * dt;
          p.y += Math.cos(p.x * 9 + p.ph) * 0.035 * dt;
        } else if (mode === 3) {
          p.y += p.sp * 0.012 * dt;
          p.x += Math.sin(t * 0.5 + p.ph) * 0.008 * dt;
        } else if (mode === 4) {
          p.y -= p.sp * 0.075 * dt;
          p.x += Math.sin(t + p.ph) * 0.006 * dt;
        } else {
          p.y -= p.sp * 0.018 * dt;
          p.x += Math.sin(t * 0.7 + p.ph) * 0.012 * dt;
        }
        if (p.x > 1.05) p.x = -0.05;
        if (p.x < -0.05) p.x = 1.05;
        if (p.y > 1.05) p.y = -0.05;
        if (p.y < -0.05) p.y = 1.05;
        const color = palette[p.ci % Math.max(1, palette.length)];
        if (!color) continue;
        ctx.globalAlpha = mode === 4 ? Math.min(0.6, p.a * 1.5) : p.a;
        ctx.drawImage(sprite(color), p.x * w - p.r, p.y * h - p.r, p.r * 2, p.r * 2);
      }
      px += (mx - px) * 0.06;
      py += (my - py) * 0.06;
      canvas.style.transform = `translate(${(px * -18).toFixed(2)}px, ${(py * -18).toFixed(2)}px)`;
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <>
      {!reduce && <canvas ref={ref} className="pointer-events-none absolute -inset-5 h-[calc(100%+40px)] w-[calc(100%+40px)]" aria-hidden="true" />}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${act === 3 ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      >
        <div
          className="vignette-pulse absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, transparent 45%, color-mix(in oklab, var(--taxi) 55%, transparent) 100%)" }}
        />
      </div>
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${act === 4 ? "opacity-100" : "opacity-0"}`}
        style={{ background: "radial-gradient(ellipse at 50% 110%, color-mix(in oklab, var(--co2) 22%, transparent), transparent 65%)" }}
        aria-hidden="true"
      />
    </>
  );
}
