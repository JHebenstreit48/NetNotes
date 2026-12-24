import type { Subpage } from '@/types/navigation';

const RFPerformance: Subpage = {
  name: 'RF & Performance',
  subpages: [
    {
      name: 'RSSI/SNR & MCS',
      path: '/networking/wireless/advanced/rf-performance/rssi-snr-and-mcs',
    },
    {
      name: 'Band Steering & Load Balance',
      path: '/networking/wireless/advanced/rf-performance/band-steering-and-load-balance',
    },
  ],
};

export default RFPerformance;
