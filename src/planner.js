export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function isWeekend(day) {
  return day === "Saturday" || day === "Sunday";
}

export function planWeek(sessions, options = {}) {
  const { allowWeekends = false, maxPerDay = 2, excludedDays = [] } = options;
  const plan = Object.fromEntries(WEEKDAYS.map((day) => [day, []]));
  const scheduled = [];
  for (const session of sessions) {
    if (!WEEKDAYS.includes(session.day)) {
      throw new Error(`Unknown day: ${session.day}`);
    }
    if (excludedDays.includes(session.day)) continue;
    if (!allowWeekends && isWeekend(session.day)) continue;
    if (plan[session.day].length >= maxPerDay) continue;
    plan[session.day].push(session);
    scheduled.push(session);
  }
  return { plan, scheduled, skipped: sessions.length - scheduled.length };
}

export function totalMinutes(plan) {
  return Object.values(plan).flat().reduce((sum, session) => sum + session.minutes, 0);
}

export function isBusinessDay(day) {
  return WEEKDAYS.includes(day) && !isWeekend(day);
}
