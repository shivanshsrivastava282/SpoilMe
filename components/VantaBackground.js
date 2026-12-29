"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";

export default function VantaBackground({ children }) {
  const vantaRef = useRef(null);

  useEffect(() => {
    const el = vantaRef.current;
    if (!el) return;

    window.THREE = THREE;

    const vantaEffect = NET({
      el,
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x3b82f6,
      backgroundColor: 0x0f172a,
    });

    const observer = new ResizeObserver(() => {
      vantaEffect.resize();
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      vantaEffect.destroy();
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#0f172a",
        overflowX: "clip",
      }}
    >
      <div style={{ position: "relative", zIndex: 1, display: "flow-root" }}>
        {children}
      </div>
    </div>
  );
}