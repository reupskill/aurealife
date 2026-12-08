"use client";
import { useEffect } from "react";

/**
 * Site-wide scroll reveal: sections below the fold fade up gently as they come into view.
 * Sections already on screen at load are left alone, and nothing moves for reduced-motion users.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>("body section, body footer")).filter(
      (el) => !el.closest(".no-reveal") && !el.parentElement?.closest("section") && el.getBoundingClientRect().top > window.innerHeight * 0.9,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    for (const el of items) {
      el.classList.add("rv");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}
