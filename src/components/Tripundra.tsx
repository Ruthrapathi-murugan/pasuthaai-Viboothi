"use client";

import { motion, type Variants } from "motion/react";
import { useId } from "react";

/**
 * The three sacred ash lines with a kumkum flame, drawn like brush strokes.
 * `play` controls when the drawing animation runs.
 */
export function Tripundra({
  className,
  play = true,
  delay = 0,
  showDot = true,
  lineColor = "#f3efe8",
  dotColor = "#f2590c",
  duration = 0.9,
}: {
  className?: string;
  play?: boolean;
  delay?: number;
  showDot?: boolean;
  lineColor?: string;
  dotColor?: string;
  duration?: number;
}) {
  const id = useId().replace(/:/g, "");
  const lines = [
    "M18 32 C 70 28, 140 26, 222 30",
    "M30 60 C 90 57, 150 56, 214 59",
    "M22 88 C 80 86, 150 84, 226 88",
  ];

  const line: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: delay + i * duration * 0.45, duration, ease: [0.65, 0, 0.35, 1] },
        opacity: { delay: delay + i * duration * 0.45, duration: 0.01 },
      },
    }),
  };

  return (
    <svg viewBox="0 0 240 120" className={className} aria-hidden="true">
      <defs>
        <filter id={`brush-${id}`} x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.9" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#brush-${id})`}>
        {lines.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke={lineColor}
            strokeWidth={13 - i}
            strokeLinecap="round"
            fill="none"
            custom={i}
            variants={line}
            initial="hidden"
            animate={play ? "show" : "hidden"}
          />
        ))}
      </g>
      {showDot && (
        <motion.path
          d="M122 14 C 132 34, 142 52, 138 74 C 135 92, 112 96, 106 80 C 100 62, 110 38, 122 14 Z"
          fill={dotColor}
          style={{ originX: "50%", originY: "90%" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={play ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ delay: delay + duration * 1.9, type: "spring", stiffness: 260, damping: 14 }}
        />
      )}
    </svg>
  );
}
