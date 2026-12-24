import type { Subpage } from '@/types/navigation';

const QoS: Subpage = {
  name: 'QoS @ Edge',
  subpages: [
    {
      name: 'Trust Boundaries',
      path: '/networking/switching/advanced/qos/trust-boundaries',
    },
    {
      name: 'CoS/DSCP Mapping',
      path: '/networking/switching/advanced/qos/cos-dscp-mapping',
    },
  ],
};

export default QoS;
