import type { Subpage } from '@/types/navigation';

const Detection: Subpage = {
  name: 'Detection Concepts',
  subpages: [
    {
      name: 'Intrusion Detection',
      path: '/ids-ips/basics/detection/intrusion-detection',
    },
    {
      name: 'IDS vs IPS',
      path: '/ids-ips/basics/detection/ids-vs-ips',
    },
  ],
};

export default Detection;
