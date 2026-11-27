"use client";

import { motion } from "motion/react";
import type { ComponentProps } from "react";

type ArriveProps = ComponentProps<typeof motion.div> & {
  /** Position in a stagger; each step waits 80ms. */
  step?: number;
  as?: "div" | "li" | "section";
};

/**
 * Rises into place once as it scrolls into view. Critically damped, so it
 * settles without overshoot. Under reduced motion, MotionConfig (in the
 * theme provider) keeps the fade and drops the travel.
 */
export function Arrive({ step = 0, as = "div", ...props }: ArriveProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", bounce: 0, duration: 0.7, delay: 0.08 * step }}
      {...props}
    />
  );
}
