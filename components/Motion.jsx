"use client";

import { useEffect } from "react";

// Everything that fades and rises into view as the visitor scrolls to it.
const REVEAL_TARGETS = [
  ".section-intro",
  ".section-heading-row",
  ".product-tile",
  ".stat-strip",
  ".feature-card",
  ".faq-card",
  ".faq-item",
  ".testimonial-card",
  ".lender-logo-card",
  ".trust-list span",
  ".calc-card",
  ".form-card",
  ".employer-check",
  ".blog-card",
  ".policy-card",
  ".compare-row",
  ".partner-cloud span",
  ".footer-grid > div"
].join(",");

const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 7;
const COUNT_MS = 1200;

const easeOutQuart = (t) => 1 - (1 - t) ** 4;

// Counts a number such as "16+" or "70%" up from zero, keeping its prefix and suffix.
function countUp(el) {
  const match = el.textContent.match(/^(\D*)(\d+)(.*)$/);
  if (!match) return () => {};
  const [, before, digits, after] = match;
  const target = Number(digits);
  const start = performance.now();
  let frame;
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / COUNT_MS);
    el.textContent = `${before}${Math.round(target * easeOutQuart(progress))}${after}`;
    if (progress < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    el.textContent = `${before}${digits}${after}`;
  };
}

// Mounted once per page (from app/template.jsx). Without JavaScript, or for visitors who
// ask for reduced motion, the page simply shows everything in place.
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.querySelector(".site-header");
    const progressBar = document.querySelector(".scroll-progress");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cssDrivesProgress = CSS.supports("animation-timeline: scroll()");
    const cleanups = [];

    // Scroll reveals. Anything already on screen is left alone so nothing blinks on load.
    if (!reduceMotion && "IntersectionObserver" in window) {
      const viewportBottom = window.innerHeight * 0.92;
      const targets = [...document.querySelectorAll(REVEAL_TARGETS)].filter((el) => {
        if (el.classList.contains("is-revealed")) return false;
        // Still waiting from an earlier page (the footer stays mounted between pages).
        if (el.hasAttribute("data-reveal")) return true;
        return el.getBoundingClientRect().top > viewportBottom;
      });

      const revealer = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target)
            .sort((a, b) => {
              const ra = a.getBoundingClientRect();
              const rb = b.getBoundingClientRect();
              return ra.top - rb.top || ra.left - rb.left;
            });
          entering.forEach((el, index) => {
            el.style.setProperty("--reveal-delay", `${Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS}ms`);
            el.classList.add("is-revealed");
            revealer.unobserve(el);
            el.querySelectorAll("[data-count]").forEach((counter) => cleanups.push(countUp(counter)));
          });
        },
        { rootMargin: "0px 0px -8% 0px" }
      );

      targets.forEach((el) => {
        el.setAttribute("data-reveal", "");
        revealer.observe(el);
      });
      root.classList.add("motion-ready");
      cleanups.push(() => revealer.disconnect());
    }

    // Parallax layers, the header shadow and (where CSS cannot) the progress bar.
    const layers = reduceMotion ? [] : [...document.querySelectorAll("[data-parallax]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const viewport = window.innerHeight;

      // Read every position first, then write, so the browser lays out only once.
      const moves = layers.map((el) => {
        // A layer from a page that has just been left can still be here for one frame.
        if (!el.isConnected) return null;
        const host = el.closest("section") ?? el.parentElement;
        if (!host) return null;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > viewport + 200) return null;
        const fromCentre = rect.top + rect.height / 2 - viewport / 2;
        return [el, fromCentre * Number(el.dataset.parallax)];
      });
      moves.forEach((move) => {
        if (move) move[0].style.translate = `0 ${move[1].toFixed(1)}px`;
      });

      header?.classList.toggle("is-scrolled", scrollY > 8);

      if (progressBar && !cssDrivesProgress) {
        const scrollable = document.documentElement.scrollHeight - viewport;
        progressBar.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, scrollY / scrollable) : 0})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
