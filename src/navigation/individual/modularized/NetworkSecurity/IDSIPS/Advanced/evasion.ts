import type { Subpage } from '@/types/navigation';

const Evasion: Subpage = {
  name: 'Evasion & Resilience',
  subpages: [
    {
      name: 'Fragmentation & TTL Tricks',
      path: '/ids-ips/advanced/evasion/fragmentation-ttl',
    },
    {
      name: 'Performance & Latency',
      path: '/ids-ips/advanced/resilience/performance-latency',
    },
  ],
};

export default Evasion;
