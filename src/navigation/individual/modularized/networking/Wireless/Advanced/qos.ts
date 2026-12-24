import type { Subpage } from '@/types/navigation';

const QoS: Subpage = {
  name: 'QoS & Services',
  subpages: [
    {
      name: 'WMM & EDCA',
      path: '/networking/wireless/advanced/qos/wmm-and-edca',
    },
    {
      name: 'Multicast over WLAN',
      path: '/networking/wireless/advanced/qos/multicast-over-wlan',
    },
  ],
};

export default QoS;
