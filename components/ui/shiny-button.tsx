"use client";

// Adapted from Magic UI's MIT-licensed Shiny Button.
// https://magicui.design/docs/components/shiny-button
import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ShinyButtonProps = ComponentProps<typeof motion.button> & {
  metal?: "gold" | "silver" | "steel";
};

export function ShinyButton({ className, metal = "silver", children, ...props }: ShinyButtonProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className={cn("titanium-control", className)}
      data-metal={metal}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}