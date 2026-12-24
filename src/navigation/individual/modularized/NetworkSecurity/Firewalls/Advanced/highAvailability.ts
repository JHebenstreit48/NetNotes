import type { Subpage } from '@/types/navigation';

const HighAvailability: Subpage = {
  name: 'High Availability',
  subpages: [
    {
      name: 'Failover & Clustering',
      path: '/network-security/firewalls/advanced/ha/failover-clustering',
    },
    {
      name: 'State Sync & Health',
      path: '/network-security/firewalls/advanced/ha/state-sync-health',
    },
  ],
};

export default HighAvailability;
