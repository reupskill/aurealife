"use client";

import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { HealthCheck } from "@/components/HealthCheck";
import { Em, eyebrow, h1, lede, paper, wrap } from "@/components/lead";

export function HealthCheckView() {
  return (
    <>
      <SiteNav joinHref="/for-you#join" />
      <main style={{ background: paper, borderTop: "1px solid #ECE7DE" }}>
        <div style={{ ...wrap, maxWidth: 920, paddingTop: 72, paddingBottom: 112, display: "flex", flexDirection: "column", gap: 40 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={eyebrow}>Free · 2 minutes · Private</span>
            <h1 style={{ ...h1, fontSize: "clamp(40px, 5vw, 68px)" }}>
              The Healthy Years <Em>Check</Em>
            </h1>
            <p style={lede}>Twelve questions. A score out of 100, a read on four areas of your health, and three simple things to do next.</p>
          </div>
          <HealthCheck source="health-check" />
        </div>
      </main>
      <SiteFooter joinHref="/for-you#join" />
    </>
  );
}
