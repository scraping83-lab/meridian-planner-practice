# meridian-planner

Plan a week of coaching sessions around client constraints: weekends are off by default, each day holds at most two sessions, and excluded days are skipped.

## Usage

```js
import { planWeek, totalMinutes } from "meridian-planner";

const { plan, scheduled, skipped } = planWeek(
  [
    { day: "Monday", client: "Dana", minutes: 60 },
    { day: "Saturday", client: "Lena", minutes: 45 },
  ],
  { allowWeekends: false, maxPerDay: 2, excludedDays: ["Friday"] },
);
```

## Development

```bash
npm test
```

No dependencies. Node 20 or newer.
