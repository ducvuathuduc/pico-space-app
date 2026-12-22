// PicoSpace Gallery core utility — pure, unit-tested.
// Visitor-journey funnel: per-step conversion from start and from the
// previous step, with anomalies flagged when counts increase.
export function funnelConversion(steps) {
  const first = steps[0]?.count ?? 0;
  return steps.map((step, i) => {
    const previous = i === 0 ? step.count : steps[i - 1].count;
    return {
      name: step.name,
      count: step.count,
      fromStart: first ? step.count / first : 0,
      fromPrevious: previous ? step.count / previous : 0,
      dropOff: i === 0 ? 0 : previous - step.count,
      anomaly: i > 0 && step.count > previous,
    };
  });
}
