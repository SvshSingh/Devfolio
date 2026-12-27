"use client";

import { useEffect, useRef } from "react";

export default function Effects() {
  const sp = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sp.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="bg-grid" />
        <div className="blob a" />
        <div className="blob b" />
        <div className="blob c" />
      </div>
      <div className="spotlight" ref={sp} aria-hidden="true" />
    </>
  );
}
