"use client";
import { useEffect } from "react";

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement("script");
    s.src = src; s.onload = () => resolve(); s.onerror = reject;
    document.head.appendChild(s);
  });
}

export default function SiteScripts() {
  useEffect(() => {
    async function init() {

      // Run site scripts
      try {
        const gsap = (window as any).gsap;
        const ScrollTrigger = (window as any).ScrollTrigger;
        

        // Visibility fix
        document.querySelectorAll('[style*="opacity: 0"],[style*="opacity:0"]').forEach((el: any) => {
          if (!el.closest('[class*="modal"],[class*="Modal"]')) el.style.opacity = "1";
        });
        document.querySelectorAll('button,a,[role="button"]').forEach((el: any) => {
          el.style.pointerEvents = "auto";
          el.style.cursor = "pointer";
        });

        // InflatingText fix
        document.querySelectorAll('[class*="InflatingText_container"]').forEach((c: any) => {
          const chars = [...c.querySelectorAll('[class*="InflatingText_character"]')] as HTMLElement[];
          if (!chars.length) return;
          chars.forEach(ch => { ch.style.transform = "translateX(-5px) scaleX(0)"; ch.style.transformOrigin = "left bottom"; });
          const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) {
              chars.forEach((ch, i) => { setTimeout(() => { ch.style.transition = "transform 0.6s cubic-bezier(0.16,1,0.3,1)"; ch.style.transform = "translateX(0) scaleX(1)"; }, i * 20); });
              obs.disconnect();
            }
          }, { threshold: 0.1 });
          obs.observe(c);
        });

        // Hover effects on images
        document.querySelectorAll('button,a,[role="button"]').forEach((el: any) => {
          const img = el.querySelector("img");
          if (!img || !gsap) return;
          el.addEventListener("mouseenter", () => gsap.to(img, { scale: 1.03, filter: "brightness(0.9)", duration: 0.75, ease: "expo.out" }));
          el.addEventListener("mouseleave", () => gsap.to(img, { scale: 1, filter: "brightness(1)", duration: 0.75, ease: "expo.out" }));
        });

        // Mark animated containers ready
        document.querySelectorAll('[class*="projects_projects"]').forEach((el: any) => el.classList.add("projects-animated", "ready"));
        document.querySelectorAll('[class*="placeholderLogo"]').forEach((el: any) => el.classList.add("animation-done"));

      } catch(e) { console.warn("SiteScripts init error:", e); }
    }
    init();
  }, []);

  return null;
}
