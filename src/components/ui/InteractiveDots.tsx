"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

const DOT_SPACING = 28;
const REST_RADIUS = 1.15;
const REST_OPACITY = 0.24;
const INTERACTION_RADIUS = 190;
const REST_COLOR = { red: 42, green: 42, blue: 42 };
const ACTIVE_COLOR = { red: 29, green: 185, blue: 84 };

export function InteractiveDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionPreference.matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let pointerX = -1;
    let pointerY = -1;
    let pointerActive = false;
    let dots: Dot[] = [];

    const render = (): void => {
      context.clearRect(0, 0, width, height);
      let unsettled = false;

      for (const dot of dots) {
        let influence = 0;
        if (pointerActive && !reducedMotion) {
          const distance = Math.hypot(dot.x - pointerX, dot.y - pointerY);
          const proximity = Math.max(0, 1 - distance / INTERACTION_RADIUS);
          influence = proximity * proximity * (3 - 2 * proximity);
        }

        const targetRadius = REST_RADIUS * (1 + influence * 0.95);
        const targetOpacity = REST_OPACITY + influence * 0.28;
        dot.radius += (targetRadius - dot.radius) * 0.18;
        dot.opacity += (targetOpacity - dot.opacity) * 0.18;
        if (Math.abs(targetRadius - dot.radius) > 0.01 || Math.abs(targetOpacity - dot.opacity) > 0.005) {
          unsettled = true;
        }

        const red = Math.round(REST_COLOR.red + (ACTIVE_COLOR.red - REST_COLOR.red) * influence);
        const green = Math.round(REST_COLOR.green + (ACTIVE_COLOR.green - REST_COLOR.green) * influence);
        const blue = Math.round(REST_COLOR.blue + (ACTIVE_COLOR.blue - REST_COLOR.blue) * influence);
        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${dot.opacity})`;
        context.fill();
      }

      if (unsettled) frameId = window.requestAnimationFrame(render);
      else frameId = 0;
    };

    const scheduleRender = (): void => {
      if (!frameId) frameId = window.requestAnimationFrame(render);
    };

    const resize = (): void => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      dots = [];
      for (let y = 14; y < height; y += DOT_SPACING) {
        for (let x = 14; x < width; x += DOT_SPACING) {
          dots.push({ x, y, radius: REST_RADIUS, opacity: REST_OPACITY });
        }
      }
      render();
    };

    const onPointerMove = (event: PointerEvent): void => {
      if (reducedMotion) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      pointerActive = true;
      scheduleRender();
    };

    const clearPointer = (): void => {
      pointerActive = false;
      scheduleRender();
    };

    const onPointerOut = (event: PointerEvent): void => {
      if (event.relatedTarget === null) clearPointer();
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
      reducedMotion = event.matches;
      if (reducedMotion) pointerActive = false;
      scheduleRender();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.addEventListener("pointerout", onPointerOut);
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", clearPointer);
      document.removeEventListener("pointerout", onPointerOut);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return <canvas aria-hidden="true" className="interactive-dots pointer-events-none fixed inset-0 z-0" ref={canvasRef} />;
}
