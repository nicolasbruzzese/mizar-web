"use client";

import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface RevealProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number;
  offset?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  offset = 24,
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const element = ref.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!element || reducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      return;
    }

    setIsVisible(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        isVisible ? "translate-y-0 opacity-100" : "opacity-0",
        className,
      )}
      style={
        {
          ...style,
          transitionDelay: isVisible ? `${delay}ms` : "0ms",
          transform: isVisible ? undefined : `translateY(${offset}px)`,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}
