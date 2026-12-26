/* How far each one lets you see: a tracker, a routine check-up and Aurea on the same stretch of time. */
export function Compare() {
  return (
    <div className="lanes">
      <div className="lane lane-top" aria-hidden="true"><span>Today</span><span>This year</span><span>The years ahead</span></div>
      <div className="lane"><h3 className="h3">Your watch</h3><p style={{ gridColumn: "2 / 3" }}>Steps and sleep</p></div>
      <div className="lane"><h3 className="h3">A check-up</h3><p style={{ gridColumn: "3 / 4" }}>One day in the year</p></div>
      <div className="lane lane-us"><h3 className="h3">Aurea</h3><p style={{ gridColumn: "2 / 5" }}><strong>Where you are, and where you&apos;re heading</strong></p></div>
    </div>
  );
}
