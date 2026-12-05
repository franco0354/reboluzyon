"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 80,
    });
  }, []);

  return null;
}
