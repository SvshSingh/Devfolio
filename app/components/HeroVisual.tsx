"use client";

import { useEffect, useRef } from "react";

export default function HeroVisual() {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!path || !dot) return;

    const W = 200,
      H = 34,
      N = 40;
    const pts: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * W;
      let y =
        H / 2 +
        Math.sin(i * 0.55) * 7 +
        Math.sin(i * 0.19) * 4 +
        (Math.random() - 0.5) * 2.2;
      y = Math.max(4, Math.min(H - 4, y));
      pts.push([x, y]);
    }
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let j = 1; j < pts.length; j++)
      d += ` L${pts[j][0].toFixed(1)},${pts[j][1].toFixed(1)}`;
    path.setAttribute("d", d);

    const reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    if (reduce) {
      dot.setAttribute("cx", String(W));
      dot.setAttribute("cy", String(pts[N - 1][1]));
      return;
    }

    let raf = 0;
    let t0: number | null = null;
    const frame = (ts: number) => {
      if (t0 === null) t0 = ts;
      const p = (((ts - t0) / 2600) % 1);
      const idx = p * (N - 1);
      const i0 = Math.floor(idx);
      const f = idx - i0;
      const a = pts[i0];
      const b = pts[Math.min(i0 + 1, N - 1)];
      dot.setAttribute("cx", (a[0] + (b[0] - a[0]) * f).toFixed(1));
      dot.setAttribute("cy", (a[1] + (b[1] - a[1]) * f).toFixed(1));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="hero-visual">
      <div className="term-card">
        <div
          role="img"
          aria-label="Terminal output from MCP-X: 492 tests passed with 98.9% coverage, evaluation harness 14 of 15 scenarios passing, and an offline demo run on recorded fixtures that succeeded in 251 milliseconds."
        >
          <div className="term-bar" aria-hidden="true">
            <span className="td r" />
            <span className="td y" />
            <span className="td g" />
            <span className="term-title mono">~/mcp-x</span>
          </div>
          <div className="term-body mono" aria-hidden="true">
            <div className="tl" style={{ ["--i" as string]: 0 }}>
              <span className="prompt">$</span> npm test
            </div>
            <div className="tl" style={{ ["--i" as string]: 1 }}>
              <span className="ok">✓</span> 492 passed · 98.9% coverage
            </div>
            <div className="tl" style={{ ["--i" as string]: 2 }}>
              <span className="prompt">$</span> npm run eval
            </div>
            <div className="tl" style={{ ["--i" as string]: 3 }}>
              <span className="ok">✓</span> 14/15 scenarios (93%)
            </div>
            <div className="tl dim" style={{ ["--i" as string]: 4 }}>
              {"  "}capability F1 0.99 · step efficiency 0.98
            </div>
            <div className="tl" style={{ ["--i" as string]: 5 }}>
              <span className="prompt">$</span> PLANNER_MODE=fixture npm run execute
              -- &quot;post a summary of today&apos;s top HN story to
              Twitter&quot;
            </div>
            <div className="tl dim" style={{ ["--i" as string]: 6 }}>
              {"  "}plan: 6 tasks in 5 waves
            </div>
            <div className="tl" style={{ ["--i" as string]: 7 }}>
              <span className="ok">✓</span> run succeeded in 251ms · 14 events
            </div>
            <div className="tl" style={{ ["--i" as string]: 8 }}>
              <span className="prompt">$</span>
              <span className="caret" />
            </div>
          </div>
        </div>
        <div className="signal-strip">
          <span className="live">
            <span className="pulse" /> systems online
          </span>
          <svg className="spark" viewBox="0 0 200 34" preserveAspectRatio="none" aria-hidden="true">
            <path className="line" ref={pathRef} d="" />
            <circle className="dot" ref={dotRef} r="2.6" cx="0" cy="17" />
          </svg>
          <span className="lat">0.5ms</span>
        </div>
      </div>
      <div className="metric-row">
        <div className="metric">
          <div className="n">1,000+</div>
          <div className="l">tests written</div>
        </div>
        <div className="metric">
          <div className="n">13</div>
          <div className="l">merged OSS PRs</div>
        </div>
        <div className="metric">
          <div className="n">750+</div>
          <div className="l">trading pairs</div>
        </div>
      </div>
    </div>
  );
}
