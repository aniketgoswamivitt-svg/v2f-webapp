"use client";

import { useEffect } from "react";

// The design kit's scripts change the DOM (the phone menu, hovers, the pinned steps), so they load
// once React has hydrated the page, never before it.
const SCRIPTS = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export default function KitScripts() {
  useEffect(() => {
    if (window.__kitLoaded) return;
    window.__kitLoaded = true;
    for (const src of SCRIPTS) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
