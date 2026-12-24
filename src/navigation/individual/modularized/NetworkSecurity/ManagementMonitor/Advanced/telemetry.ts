import type { Subpage } from '@/types/navigation';

const Telemetry: Subpage = {
  name: 'Telemetry',
  subpages: [
    {
      name: 'NetFlow / IPFIX',
      path: '/mgmt/advanced/telemetry/netflow-ipfix',
    },
    {
      name: 'Baselines & Thresholds',
      path: '/mgmt/advanced/telemetry/baselines-thresholds',
    },
  ],
};

export default Telemetry;
