import { parseOpeningHours } from '../lib/hours.ts';
import { officeHours } from './business.ts';

/** Studio phone and yard office hours, local to the site time zone. */
export const hours = parseOpeningHours(officeHours);
