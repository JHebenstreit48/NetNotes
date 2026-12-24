import type { Subpage } from '@/types/navigation';

const Engines: Subpage = {
  name: 'Detection Engines',
  subpages: [
    {
      name: 'Signatures & Thresholds',
      path: '/ids-ips/advanced/engines/signatures-thresholds',
    },
    {
      name: 'Anomaly & Behavior',
      path: '/ids-ips/advanced/engines/anomaly-behavior',
    },
  ],
};

export default Engines;
