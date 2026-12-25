"use client";

import { HealthCheck } from "@/components/HealthCheck";
import { Photo } from "@/components/Photo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";

export function HealthCheckView() {
  return (
    <>
      <SiteNav />
      <main className="mist">
        <div className="wrap check">
          <div className="stack check-side">
            <h1 className="d2">The Healthy Years Check</h1>
            <p className="lede">Twelve questions. A score out of 100, a read on four areas of your health, and simple things to do next. Free, private and about two minutes.</p>
            <div className="check-photo"><Photo name="older-couple" alt="An older couple enjoying time together" sizes="(max-width: 860px) 100vw, 40vw" /></div>
          </div>
          <HealthCheck source="health-check" />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
