"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Github, Home, Layers3, Mail, Menu, UserRound, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useNavigationMenu } from "@/components/layout/NavigationMenuContext";
import { HeroVinylDisc } from "@/components/ui/HeroVinylDisc";

const navigation = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Projects", href: "#projects", icon: Layers3 },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Contact", href: "#contact", icon: Mail },
];

const menuVariants: Variants = {
  closed: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    visibility: "hidden",
    transition: { duration: 0.16, when: "afterChildren", staggerChildren: 0.025, staggerDirection: -1 },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    visibility: "visible",
    transition: { duration: 0.2, when: "beforeChildren", staggerChildren: 0.055 },
  },
};

const menuItemVariants: Variants = {
  closed: { opacity: 0, x: -8 },
  open: { opacity: 1, x: 0, transition: { duration: 0.18 } },
};

const staticMenuVariants: Variants = {
  closed: { opacity: 0, visibility: "hidden" },
  open: { opacity: 1, visibility: "visible", transition: { duration: 0 } },
};

const staticItemVariants: Variants = {
  closed: { opacity: 0 },
  open: { opacity: 1, transition: { duration: 0 } },
};

function BrandMark() {
  const canTilt = useRef(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const scaleTarget = useMotionValue(1);
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]), { stiffness: 190, damping: 22 });
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), { stiffness: 190, damping: 22 });
  const scale = useSpring(scaleTarget, { stiffness: 190, damping: 22 });
  const z = useTransform(scale, [1, 1.06], [0, 10]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateAvailability = (): void => {
      canTilt.current = finePointer.matches && !reducedMotion.matches;
      if (!canTilt.current) {
        pointerX.set(0);
        pointerY.set(0);
        scaleTarget.set(1);
      }
    };
    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, [pointerX, pointerY, scaleTarget]);

  const onPointerMove = (event: ReactPointerEvent<HTMLAnchorElement>): void => {
    if (!canTilt.current || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const reset = (): void => {
    pointerX.set(0);
    pointerY.set(0);
    scaleTarget.set(1);
  };

  return (
    <span className="brand-mark-perspective">
      <motion.a
        className="brand-mark"
        href="#home"
        aria-label="Harshvardhan Jha home"
        onPointerEnter={() => { if (canTilt.current) scaleTarget.set(1.06); }}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, scale, z, transformStyle: "preserve-3d" }}
      >
        <span className="brand-dot" /> HJ<span className="brand-period">.</span>
      </motion.a>
    </span>
  );
}

export function Sidebar() {
  const { menuOpen, setMenuOpen } = useNavigationMenu();
  const [activeHref, setActiveHref] = useState("#home");
  const sidebarRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const menuMotion = shouldReduceMotion ? staticMenuVariants : menuVariants;
  const itemMotion = shouldReduceMotion ? staticItemVariants : menuItemVariants;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent): void => {
      const target = event.target;
      if (target instanceof Node && !sidebarRef.current?.contains(target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      {menuOpen && <button aria-label="Close navigation menu" className="sidebar-menu-backdrop" onClick={() => setMenuOpen(false)} type="button" />}
      <aside className="sidebar-shell" ref={sidebarRef}>
        <div className="sidebar-brand-row">
          <BrandMark />
          <button
            aria-controls="sidebar-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            ref={toggleRef}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
        <AnimatePresence>
          <motion.nav
            animate={menuOpen ? "open" : "closed"}
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className="sidebar-nav"
            id="sidebar-navigation"
            initial="closed"
            variants={menuMotion}
          >
            {navigation.map(({ label, href, icon: Icon }) => (
              <motion.a
                aria-current={activeHref === href ? "page" : undefined}
                className={`nav-link${activeHref === href ? " nav-link-active" : ""}`}
                href={href}
                key={label}
                onClick={() => { setActiveHref(href); setMenuOpen(false); }}
                variants={itemMotion}
                whileHover={shouldReduceMotion ? undefined : { x: 4, z: 10, rotateY: -3 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{label}</span>
              </motion.a>
            ))}
          </motion.nav>
        </AnimatePresence>
        <div className="sidebar-spacer" />
        <HeroVinylDisc />
        <div className="now-building">
          <div className="eyebrow"><span className="live-dot" /> NOW BUILDING</div>
          <p>Making the everyday web a little more useful.</p>
          <span className="building-tag">Extensions · Python · C</span>
        </div>
        <a className="github-side" href={profile.github} target="_blank" rel="noreferrer">
          <Github size={17} /> <span>GitHub</span>
        </a>
        <div className="sidebar-footer">© {new Date().getFullYear()} HJ</div>
      </aside>
    </>
  );
}
