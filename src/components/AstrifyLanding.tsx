"use client";

import { useEffect } from "react";
import "./AstrifyLanding.css";
import { ASTRIFY_LANDING_MARKUP } from "./astrifyMarkup";
import { initAstrifyLanding } from "./astrifyLandingScript";

export function AstrifyLanding() {
  useEffect(() => {
    const prevOverflow = document.documentElement.style.overflow;
    initAstrifyLanding();
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: ASTRIFY_LANDING_MARKUP }} />
  );
}
