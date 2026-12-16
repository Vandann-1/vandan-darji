"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "./BrandLogo";

const BRAND_LETTERS = Array.from(siteConfig.name);

export function IntroSplash() {
  const lockupRef = useRef<HTMLDivElement>(null);

  const [showText, setShowText] = useState(false);
  const [docking, setDocking] = useState(false);
  const [dockTransform, setDockTransform] = useState({
    x: 0,
    y: 0,
    scale: 0.35,
  });
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers: number[] = [];

    // 1. Logo enters centered on mount (0.0s -> 0.45s)
    // 2. Logo slides left and full "Vandan Darji" unfolds letter by letter (0.45s -> 1.47s)
    timers.push(window.setTimeout(() => setShowText(true), 450));

    // 3. Hold full "[Logo] Vandan Darji" centered (1.47s -> 2.15s), then fly up fast into navbar (2.15s -> 2.65s)
    timers.push(
      window.setTimeout(() => {
        const sourceEl = lockupRef.current;
        const targetEl = document.getElementById("navbar-brand-lockup");

        if (sourceEl && targetEl) {
          const sourceRect = sourceEl.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();

          const scale =
            sourceRect.width > 0 ? targetRect.width / sourceRect.width : 0.35;
          const dx =
            targetRect.left +
            targetRect.width / 2 -
            (sourceRect.left + sourceRect.width / 2);
          const dy =
            targetRect.top +
            targetRect.height / 2 -
            (sourceRect.top + sourceRect.height / 2);

          setDockTransform({ x: dx, y: dy, scale });
        }

        setDocking(true);
      }, 2150)
    );

    // 4. Clean unmount after landing in navbar header (~2.7s total)
    timers.push(window.setTimeout(() => setDone(true), 2700));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (done) return null;

  return (
    <MotionConfig reducedMotion="never">
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[100] flex items-center justify-center px-4 ${
          docking ? "pointer-events-none" : ""
        }`}
      >
        {/* Background canvas fades out smoothly as lockup glides into header */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: docking ? 0 : 1 }}
          transition={{
            duration: 0.45,
            delay: docking ? 0.05 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 bg-[#F4F4F2]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#171717 0.75px, transparent 0.75px)",
              backgroundSize: "14px 14px",
            }}
          />
        </motion.div>

        {/* Big Center Lockup -> Glides & Scales directly into #navbar-brand-lockup */}
        <motion.div
          ref={lockupRef}
          initial={false}
          animate={
            docking
              ? {
                  x: dockTransform.x,
                  y: dockTransform.y,
                  scale: dockTransform.scale,
                  opacity: [1, 1, 0],
                }
              : { x: 0, y: 0, scale: 1, opacity: 1 }
          }
          transition={
            docking
              ? {
                  duration: 0.5,
                  ease: [0.76, 0, 0.24, 1],
                  opacity: { duration: 0.5, times: [0, 0.88, 1] },
                }
              : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative z-10 inline-flex items-center justify-center origin-center"
        >
          {/* Big Logo enters centered, then smoothly slides left as text mounts */}
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            }}
            className="shrink-0"
          >
            <BrandLogo
              width={112}
              height={96}
              className="h-11 w-12 sm:h-16 sm:w-20 md:h-20 md:w-24 lg:h-24 lg:w-28"
              primaryColor="#171717"
              secondaryColor="#666666"
            />
          </motion.div>

          {/* Full-width container (never clipped) with staggered letter reveal */}
          {showText && (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.1 },
              }}
              className="pl-3 sm:pl-5 md:pl-7 whitespace-nowrap"
            >
              <span className="inline-flex items-center font-heading text-[28px] sm:text-5xl md:text-6xl lg:text-[5rem] font-bold tracking-[-0.04em] leading-none text-[#171717]">
                {BRAND_LETTERS.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.08 + idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </MotionConfig>
  );
}
