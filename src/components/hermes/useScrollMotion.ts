import * as React from "react";

interface ScrollMotionOptions {
  /** Re-scan DOM parallax targets when active route changes */
  routeKey: string;
}

/**
 * Single requestAnimationFrame scroll-physics & parallax driver mirroring hermesagent.com:
 * - Updates `--py-hero` and `--hw-hero-progress` (0 -> 1) on `[data-hero-stage]`
 * - Updates `--py-img` smoothly on every `.hw-parallax` inside `.hw-teams-plate` / `[data-parallax-box]`
 * - Updates `--hw-stage-tilt` (subtle 3D flatten from 5deg -> 0deg) on `[data-hero-app]`
 * - Updates `--hw-footer-opacity` (0 -> 1) and `--hw-footer-lift` (px) on `.hw-footer-reveal`
 * - Updates `--scroll-y` (%) and `.is-scrolling` class on `#hw-frame-scroll`
 */
export function useScrollMotion({ routeKey }: ScrollMotionOptions) {
  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const initialFooter = document.querySelector<HTMLElement>(".hw-footer-reveal");
      if (initialFooter) {
        initialFooter.style.setProperty("--hw-footer-opacity", "1");
        initialFooter.style.setProperty("--hw-footer-lift", "0px");
      }
      return;
    }

    const scrollBeacon = document.getElementById("hw-frame-scroll");

    let heroStage: HTMLElement | null = null;
    let heroApp: HTMLElement | null = null;
    let footerEl: HTMLElement | null = null;
    let parallaxBoxes: Array<{ box: HTMLElement; img: HTMLElement | null; current: number }> = [];

    const scanTargets = () => {
      heroStage = document.querySelector<HTMLElement>("[data-hero-stage]");
      heroApp = document.querySelector<HTMLElement>("[data-hero-app]");
      footerEl = document.querySelector<HTMLElement>(".hw-footer-reveal");
      const prevMap = new Map(parallaxBoxes.map((entry) => [entry.box, entry.current]));
      parallaxBoxes = Array.from(
        document.querySelectorAll<HTMLElement>(".hw-teams-plate, [data-parallax-box]"),
      ).map((box) => ({
        box,
        img: box.querySelector<HTMLElement>(".hw-parallax"),
        current: prevMap.get(box) ?? 0,
      }));
    };

    let smoothScrollY = window.scrollY;
    let targetScrollY = window.scrollY;
    let rafId = 0;
    let scrollIdleTimer = 0;
    let active = true;

    const updateFrame = () => {
      if (!active) return;

      const vh = window.innerHeight || 900;
      const docHeight = Math.max(document.documentElement.scrollHeight - vh, 1);

      // Gentle inertia damping for silky parallax movement
      const diff = targetScrollY - smoothScrollY;
      smoothScrollY = Math.abs(diff) < 0.15 ? targetScrollY : smoothScrollY + diff * 0.14;

      // 1. Ambient edge scroll beacon position
      if (scrollBeacon) {
        const pct = Math.min(100, Math.max(0, (smoothScrollY / docHeight) * 100));
        scrollBeacon.style.setProperty("--scroll-y", `${pct.toFixed(2)}%`);
      }

      // 2. Hero stage parallax + exit fade/blur
      if (heroStage) {
        const stageHeight = Math.max(heroStage.offsetHeight, vh * 0.75);
        const progress = Math.min(1, Math.max(0, smoothScrollY / (stageHeight * 0.85)));
        heroStage.style.setProperty("--py-hero", `${(smoothScrollY * 0.42).toFixed(2)}px`);
        heroStage.style.setProperty("--hw-hero-progress", progress.toFixed(4));
      }

      // 3. Hero app showcase subtle pitch flatten & depth scale on scroll
      if (heroApp) {
        const rect = heroApp.getBoundingClientRect();
        const norm = Math.min(1, Math.max(0, (rect.top - vh * 0.12) / (vh * 0.72)));
        const tilt = norm * 6.5;
        const scale = 1 - norm * 0.032;
        heroApp.style.setProperty("--hw-app-tilt", `${tilt.toFixed(2)}deg`);
        heroApp.style.setProperty("--hw-app-scale", scale.toFixed(4));
      }

      // 4. Every feature / portal plate vertical parallax glide
      let needsMoreFrames = Math.abs(targetScrollY - smoothScrollY) >= 0.15;
      for (let i = 0; i < parallaxBoxes.length; i++) {
        const entry = parallaxBoxes[i];
        if (!entry.img) continue;
        const rect = entry.box.getBoundingClientRect();
        if (rect.bottom < -160 || rect.top > vh + 160) continue;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.5 + rect.height * 0.5);
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const targetOffset = clamped * -36;
        const delta = targetOffset - entry.current;
        entry.current = Math.abs(delta) < 0.08 ? targetOffset : entry.current + delta * 0.15;
        if (Math.abs(delta) >= 0.08) needsMoreFrames = true;
        entry.img.style.setProperty("--py-img", `${entry.current.toFixed(2)}px`);
      }

      // 5. Curtain-reveal atmospheric footer dissolve & rising crest
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        const revealSpan = Math.max(Math.min(fRect.height, vh) * 0.85, 260);
        const distanceRemaining = Math.max(0, fRect.bottom - vh);
        const opacity = Math.min(1, Math.max(0, 1 - distanceRemaining / revealSpan));
        const lift = (1 - opacity) * 38;
        footerEl.style.setProperty("--hw-footer-opacity", opacity.toFixed(4));
        footerEl.style.setProperty("--hw-footer-lift", `${lift.toFixed(2)}px`);
      }

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(updateFrame);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      targetScrollY = window.scrollY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFrame);
      }
    };

    const onScroll = () => {
      if (scrollBeacon) {
        scrollBeacon.classList.add("is-scrolling");
        window.clearTimeout(scrollIdleTimer);
        scrollIdleTimer = window.setTimeout(() => {
          scrollBeacon.classList.remove("is-scrolling");
        }, 320);
      }
      schedule();
    };

    const rescanAndRun = () => {
      scanTargets();
      schedule();
    };

    rescanAndRun();
    const settleFast = window.setTimeout(rescanAndRun, 220);
    const settleLate = window.setTimeout(rescanAndRun, 480);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", rescanAndRun, { passive: true });

    return () => {
      active = false;
      window.clearTimeout(scrollIdleTimer);
      window.clearTimeout(settleFast);
      window.clearTimeout(settleLate);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", rescanAndRun);
    };
  }, [routeKey]);
}
