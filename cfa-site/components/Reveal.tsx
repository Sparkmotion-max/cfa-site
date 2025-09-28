"use client";

import { useEffect, useRef } from 'react';

/**
 * A simple reveal wrapper that fades and slides content into view when it
 * enters the viewport. Use this component to wrap any element that should
 * animate on scroll.
 */
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    // Set initial state
    el.style.transform = 'translateY(10px)';
    el.style.opacity = '0';
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition =
            'transform 200ms cubic-bezier(0.22,1,0.36,1), opacity 200ms';
          el.style.transform = 'translateY(0)';
          el.style.opacity = '1';
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}