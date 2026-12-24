import type { Subpage } from '@/types/navigation';

const Placement: Subpage = {
  name: 'Placement & Tuning',
  subpages: [
    {
      name: 'Inline vs SPAN/TAP',
      path: '/ids-ips/basics/placement/inline-vs-span',
    },
    {
      name: 'Reducing False Positives',
      path: '/ids-ips/basics/tuning/reducing-false-positives',
    },
  ],
};

export default Placement;
