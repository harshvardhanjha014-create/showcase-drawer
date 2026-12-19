"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

const springSettings = { stiffness: 180, damping: 24, mass: 0.7 };

export function HeroBanner() {
  const [imageFailed, setImageFailed] = useState(false);
  const canTilt = useRef(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const scaleTarget = useMotionValue(1);
  const elevationTarget = useMotionValue(0);
  const glareTarget = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [7, -7]), springSettings);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), springSettings);
  const scale = useSpring(scaleTarget, springSettings);
  const elevation = useSpring(elevationTarget, springSettings);
  const avatarDepth = useTransform(elevation, [0, 1], [0, 34]);
  const headingDepth = useTransform(elevation, [0, 1], [0, 30]);
  const badgeDepth = useTransform(elevation, [0, 1], [0, 26]);
  const actionDepth = useTransform(elevation, [0, 1], [0, 28]);
  const indexDepth = useTransform(elevation, [0, 1], [0, 12]);
  const depth = useTransform(scale, [1, 1.015], [0, 12]);
  const glareOpacity = useSpring(glareTarget, { stiffness: 150, damping: 25 });
  const glareX = useTransform(pointerX, [-1, 1], ["0%", "100%"]);
  const glareY = useTransform(pointerY, [-1, 1], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(ellipse 46% 58% at ${glareX} ${glareY}, rgba(255,255,255,.16), rgba(29,185,84,.12) 34%, transparent 100%)`;
  const shadow = useTransform(
    scale,
    [1, 1.015],
    [
      "0 12px 30px rgba(0,0,0,.18)",
      "0 28px 58px rgba(0,0,0,.42), 0 0 36px rgba(29,185,84,.13)",
    ],
  );

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resetTilt = (): void => {
      pointerX.set(0);
      pointerY.set(0);
      scaleTarget.set(1);
      elevationTarget.set(0);
      glareTarget.set(0);
    };

    const updateAvailability = (): void => {
      canTilt.current = finePointer.matches && !reducedMotion.matches;
      if (!canTilt.current) resetTilt();
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, [elevationTarget, glareTarget, pointerX, pointerY, scaleTarget]);

  const handlePointerEnter = (): void => {
    if (canTilt.current) {
      scaleTarget.set(1.015);
      elevationTarget.set(1);
      glareTarget.set(1);
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (!canTilt.current || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const handlePointerLeave = (): void => {
    pointerX.set(0);
    pointerY.set(0);
    scaleTarget.set(1);
    elevationTarget.set(0);
    glareTarget.set(0);
  };

  return (
    <section className="hero-perspective" id="home">
      <motion.div
        className="hero-banner"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerMove={handlePointerMove}
        style={{
          rotateX,
          rotateY,
          scale,
          z: depth,
          boxShadow: shadow,
          transformStyle: "preserve-3d",
        }}
      >
        <div className="hero-grain" />
        <motion.div
          aria-hidden="true"
          className="hero-glare pointer-events-none"
          style={{ background: glareBackground, opacity: glareOpacity }}
        />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <motion.div className="hero-avatar-wrap" style={{ z: avatarDepth }}>
            <div className="hero-avatar-fallback" />
            {!imageFailed && (
              <Image
                className="hero-avatar"
                src="/images/avatar.png"
                alt="Portrait of Harshvardhan Jha"
                width={144}
                height={144}
                priority
                onError={() => setImageFailed(true)}
              />
            )}
          </motion.div>
          <div className="hero-copy">
            <div className="hero-location"><MapPin size={13} /> {profile.location}</div>
            <motion.h1 style={{ z: headingDepth }}>{profile.name}</motion.h1>
            <motion.div className="role-badge" style={{ z: badgeDepth }}><Sparkles size={13} /> {profile.role}</motion.div>
            <p>{profile.bio}</p>
            <div className="hero-actions">
              <motion.a className="button-primary" href="#projects" style={{ z: actionDepth }}>
                Explore my work <ArrowDown size={16} />
              </motion.a>
              <motion.a className="button-secondary" href={profile.github} target="_blank" rel="noreferrer" style={{ z: actionDepth }}>
                GitHub <ArrowUpRight size={15} />
              </motion.a>
            </div>
          </div>
          <motion.div className="hero-index" style={{ z: indexDepth }}>
            <span>INDEPENDENT<br />DEVELOPER</span><b>01<span>/</span>04</b>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
