import { DAYS, type OpeningHours } from '../lib/hours.ts';

/** Studio phone and yard office hours, local to the site time zone. */
export const hours: readonly OpeningHours[] = DAYS.map(day => {
  if (day === 'Sunday') return { day };
  if (day === 'Saturday') return { day, opens: '08:00', closes: '12:00' };
  return { day, opens: '07:00', closes: '16:30' };
});
