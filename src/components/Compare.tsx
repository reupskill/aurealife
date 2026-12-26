/* How far each one lets you see: a tracker, a routine check-up and Aurea on the same stretch of time. */
import { site } from "@/lib/site";

export function Compare() {
  return (
    <div className="lanes">
      <div className="lane lane-top" aria-hidden="true"><span>Today</span><span>This year</span><span>The years ahead</span></div>
      <div className="lane"><h3 className="h3">Your fitness tracker</h3><p style={{ gridColumn: "2 / 3" }}><strong>Today</strong>Steps, sleep and heart rate.</p></div>
      <div className="lane"><h3 className="h3">A routine check-up</h3><p style={{ gridColumn: "3 / 4" }}><strong>One day in the year</strong>A short list of numbers, and a printout.</p></div>
      <div className="lane lane-us"><h3 className="h3">Aurea</h3><p style={{ gridColumn: "2 / 5" }}><strong>Where you are, and where you&apos;re heading</strong>{site.markerCount} biomarkers to choose from, your family history and your tracker, read together by one team, with a plan that moves with you.</p></div>
    </div>
  );
}
