"use client";

import { useEffect, useState } from "react";

export function Copyright() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <p>&copy; {year} Spearhead. All rights reserved.</p>;
}
