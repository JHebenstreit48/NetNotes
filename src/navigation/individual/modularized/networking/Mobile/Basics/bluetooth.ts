import type { Subpage } from '@/types/navigation';

const Bluetooth: Subpage = {
  name: 'Bluetooth',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/mobile/basics/bluetooth/introduction',
    },
    {
      name: 'Pairing & Profiles',
      path: '/networking/mobile/basics/bluetooth/pairing-and-profiles',
    },
  ],
};

export default Bluetooth;
