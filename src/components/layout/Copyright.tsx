"use client";

import { useEffect, useRef } from "react";

export function Copyright() {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = String(new Date().getFullYear());
    }
  }, []);

  return (
    <p>
      &copy; <span ref={ref}>2026</span> Spearhead. All rights reserved.
    </p>
  );
}
