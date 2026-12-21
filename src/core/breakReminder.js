// PicoSpace Gallery core utility — pure, unit-tested.

// 20-20-20 rule tracker: after 20 minutes of active viewing, prompt a
// 20-second look-away break. Snoozing extends the current interval once
// per prompt cycle; taking the break resets the clock.
export function createBreakReminder({intervalMs = 20*60*1000, snoozeMs = 5*60*1000} = {}) {
  let activeMs = 0, snoozes = 0;
  return {
    recordActive(ms) { if (ms > 0) activeMs += ms; },
    due() { return activeMs >= intervalMs + snoozes*snoozeMs; },
    remainingMs() { return Math.max(0, intervalMs + snoozes*snoozeMs - activeMs); },
    progress() { return Math.min(1, activeMs / (intervalMs + snoozes*snoozeMs)); },
    snooze() { if (this.due()) snoozes += 1; },
    takeBreak() { activeMs = 0; snoozes = 0; },
  };
}
