import type { Subpage } from '@/types/navigation';

const Monitoring: Subpage = {
  name: 'Monitoring',
  subpages: [
    {
      name: 'Dashboards & Alerts',
      path: '/networking/cloud/basics/monitoring/dashboards-and-alerts',
    },
    {
      name: 'Health & Telemetry',
      path: '/networking/cloud/basics/monitoring/health-and-telemetry',
    },
  ],
};

export default Monitoring;
