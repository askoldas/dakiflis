"use client";

import { useEffect, useRef, useState } from "react";

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealBlock({ children, className }: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const isAboveOrInView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.96;
    };

    if (isAboveOrInView()) {
      setState("visible");
      return;
    }

    setState("hidden");

    const revealIfReady = () => {
      if (isAboveOrInView()) {
        setState("visible");
        observer.disconnect();
        window.removeEventListener("scroll", revealIfReady);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || isAboveOrInView()) {
            setState("visible");
            observer.disconnect();
            window.removeEventListener("scroll", revealIfReady);
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
    );

    observer.observe(el);
    window.addEventListener("scroll", revealIfReady, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealIfReady);
    };
  }, []);

  return (
    <div ref={ref} data-reveal={state} className={className}>
      {children}
    </div>
  );
}
