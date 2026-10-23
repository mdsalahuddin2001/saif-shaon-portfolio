"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Theme + motion defaults. `reducedMotion="user"` drops transform animations when the OS asks for reduced motion. */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 140, damping: 24, mass: 1 }}>
        {children}
      </MotionConfig>
    </NextThemesProvider>
  );
}
