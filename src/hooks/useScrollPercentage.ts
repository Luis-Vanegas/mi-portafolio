"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook that tracks the vertical scroll percentage of the page.
 * Returns a value from 0 to 100 representing how far the user has scrolled.
 *
 * Uses requestAnimationFrame for performance optimization.
 */
export function useScrollPercentage(): number {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const handleScroll = useCallback(() => {
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setScrollPercentage(0);
        return;
      }

      const percentage = Math.min((scrollTop / docHeight) * 100, 100);
      setScrollPercentage(Math.round(percentage * 100) / 100);
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Calculate initial position
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  return scrollPercentage;
}
