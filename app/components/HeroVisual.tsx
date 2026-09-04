"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVisual() {
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [photo, setPhoto] = useState<"loading" | "ok" | "error">("loading");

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
      <div className={`portrait ${photo === "ok" ? "has-photo" : ""}`}>
        <div className="portrait-inner">
          <span className="corner" style={{ top: 12, left: 12, borderTop: "2px solid", borderLeft: "2px solid" }} />
          <span className="corner" style={{ top: 12, right: 12, borderTop: "2px solid", borderRight: "2px solid" }} />
          <span className="corner" style={{ bottom: 44, left: 12, borderBottom: "2px solid", borderLeft: "2px solid" }} />
          <span className="corner" style={{ bottom: 44, right: 12, borderBottom: "2px solid", borderRight: "2px solid" }} />
          {photo !== "error" && (
            // Drop a square-ish photo at public/profile.jpg and it appears here automatically.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="photo"
              src="/profile.jpg"
              alt="Sourav Singh"
              onLoad={() => setPhoto("ok")}
              onError={() => setPhoto("error")}
            />
          )}
          <span className="monogram">SS</span>
          <span className="ph-note mono">// add public/profile.jpg</span>
        </div>
        <div className="signal-strip">
          <span className="live">
            <span className="pulse" /> systems online
          </span>
          <svg className="spark" viewBox="0 0 200 34" preserveAspectRatio="none">
            <path className="line" ref={pathRef} d="" />
            <circle className="dot" ref={dotRef} r="2.6" cx="0" cy="17" />
          </svg>
          <span className="lat">0.5ms</span>
        </div>
      </div>
      <div className="metric-row">
        <div className="metric">
          <div className="n">509</div>
          <div className="l">tests written</div>
        </div>
        <div className="metric">
          <div className="n">98.7%</div>
          <div className="l">peak coverage</div>
        </div>
        <div className="metric">
          <div className="n">750+</div>
          <div className="l">trading pairs</div>
        </div>
      </div>
    </div>
  );
}
