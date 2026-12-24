import type { Subpage } from '@/types/navigation';

const NoiseAndDistance: Subpage = {
  name: 'Noise & Distance',
  subpages: [
    {
      name: 'Attenuation & Distance',
      path: '/networking/tcp-ip-model/layers/network-access/advanced/physical/noise-and-distance/attenuation-and-distance',
    },
    {
      name: 'Crosstalk & EMI',
      path: '/networking/tcp-ip-model/layers/network-access/advanced/physical/noise-and-distance/crosstalk-and-emi',
    },
  ],
};

export default NoiseAndDistance;