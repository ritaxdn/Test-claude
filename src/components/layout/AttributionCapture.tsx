"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Retient la campagne d'arrivée (utm, gclid, fbclid) pour l'attacher aux demandes envoyées au CRM. */
export function AttributionCapture({ source, medium }: { source?: string; medium?: string }) {
  useEffect(() => {
    captureAttribution(source ? { utm_source: source, ...(medium && { utm_medium: medium }) } : undefined);
  }, [source, medium]);
  return null;
}
