"use client";

import { useEffect, useRef } from "react";

interface Point {
  x: number;
  y: number;
}

interface LightningBolt {
  points: Point[];
  age: number;
  lifetime: number;
  width: number;
  color: "29, 185, 84" | "74, 222, 128";
  flickerSeed: number;
}

const MAX_BOLTS = 30;
const MIN_LIFETIME = 250;
const LIFETIME_RANGE = 130;

function createBolt(x: number, y: number): LightningBolt {
  const angle = Math.random() * Math.PI * 2;
  const length = 38 + Math.random() * 56;
  const segments = 5;
  const perpendicularX = -Math.sin(angle);
  const perpendicularY = Math.cos(angle);
  const points: Point[] = [{ x, y }];

  for (let index = 1; index < segments; index += 1) {
    const progress = index / segments;
    const jitter = (Math.random() - 0.5) * 26 * Math.sin(progress * Math.PI);
    points.push({
      x: x + Math.cos(angle) * length * progress + perpendicularX * jitter,
      y: y + Math.sin(angle) * length * progress + perpendicularY * jitter,
    });
  }
  points.push({ x: x + Math.cos(angle) * length, y: y + Math.sin(angle) * length });

  return {
    points,
    age: 0,
    lifetime: MIN_LIFETIME + Math.random() * LIFETIME_RANGE,
    width: 1.2 + Math.random() * 0.9,
    color: Math.random() > 0.45 ? "29, 185, 84" : "74, 222, 128",
    flickerSeed: Math.random() * Math.PI * 2,
  };
}

export function ClickSparks() {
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
    let previousFrameTime = 0;
    const bolts: LightningBolt[] = [];

    const resize = (): void => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
    };

    const drawBolt = (bolt: LightningBolt, opacity: number): void => {
      const first = bolt.points[0];
      context.beginPath();
      context.moveTo(first.x, first.y);
      for (let index = 1; index < bolt.points.length; index += 1) {
        const point = bolt.points[index];
        context.lineTo(point.x, point.y);
      }
      context.lineJoin = "miter";
      context.lineCap = "square";
      const flicker = 0.72 + (Math.sin(bolt.age * 0.065 + bolt.flickerSeed) > 0.48 ? 0.28 : 0.06);

      context.shadowColor = `rgba(${bolt.color}, ${opacity * 0.9})`;
      context.shadowBlur = 12;
      context.strokeStyle = `rgba(${bolt.color}, ${opacity * flicker * 0.72})`;
      context.lineWidth = bolt.width * 3.3;
      context.stroke();

      context.shadowBlur = 0;
      context.strokeStyle = `rgba(${bolt.color}, ${opacity * flicker})`;
      context.lineWidth = bolt.width;
      context.stroke();
      context.strokeStyle = `rgba(220, 255, 232, ${opacity * flicker * 0.8})`;
      context.lineWidth = 0.55;
      context.stroke();
    };

    const drawFrame = (time: number): void => {
      frameId = 0;
      const elapsed = previousFrameTime ? Math.min(time - previousFrameTime, 40) : 16.67;
      previousFrameTime = time;
      context.clearRect(0, 0, width, height);

      for (let index = bolts.length - 1; index >= 0; index -= 1) {
        const bolt = bolts[index];
        bolt.age += elapsed;
        if (bolt.age >= bolt.lifetime) {
          bolts.splice(index, 1);
          continue;
        }
        const progress = bolt.age / bolt.lifetime;
        const opacity = (1 - progress) ** 1.25;
        drawBolt(bolt, opacity);
      }

      if (bolts.length > 0) frameId = window.requestAnimationFrame(drawFrame);
      else previousFrameTime = 0;
    };

    const startAnimation = (): void => {
      if (!frameId) frameId = window.requestAnimationFrame(drawFrame);
    };

    const spawnBolts = (event: PointerEvent): void => {
      if (reducedMotion) return;
      const count = 1 + Math.floor(Math.random() * 3);
      for (let index = 0; index < count; index += 1) {
        bolts.push(createBolt(event.clientX, event.clientY));
      }
      if (bolts.length > MAX_BOLTS) bolts.splice(0, bolts.length - MAX_BOLTS);
      startAnimation();
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        bolts.length = 0;
        previousFrameTime = 0;
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        context.clearRect(0, 0, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", spawnBolts, { passive: true });
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", spawnBolts);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return <canvas aria-hidden="true" className="click-sparks pointer-events-none fixed inset-0 z-50" ref={canvasRef} />;
}
