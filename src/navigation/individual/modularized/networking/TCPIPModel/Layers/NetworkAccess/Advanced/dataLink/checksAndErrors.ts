import type { Subpage } from '@/types/navigation';

const ChecksAndErrors: Subpage = {
  name: 'Checks & Errors',
  subpages: [
    {
      name: 'FCS/CRC',
      path: '/networking/tcp-ip-model/layers/network-access/advanced/data-link/checks-and-errors/fcs-crc',
    },
    {
      name: 'Errors & Collisions',
      path: '/networking/tcp-ip-model/layers/network-access/advanced/data-link/checks-and-errors/errors-and-collisions',
    },
  ],
};

export default ChecksAndErrors;