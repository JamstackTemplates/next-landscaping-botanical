'use client';

import { useEffect, useState } from 'react';
import { studioOpeningLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

export function OpenBadge({ hours }: { hours: readonly OpeningHours[] }) {
  const [label, setLabel] = useState('');
  useEffect(() => {
    const update = () => setLabel(studioOpeningLabel(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);
  return label && label !== 'See opening hours'
    ? <span className="open-status" data-open={label.startsWith('Studio open now')}>{label}</span>
    : null;
}
