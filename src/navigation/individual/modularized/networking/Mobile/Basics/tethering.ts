import type { Subpage } from '@/types/navigation';

const Tethering: Subpage = {
  name: 'Tethering',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/mobile/basics/tethering/introduction',
    },
    {
      name: 'USB vs Wi-Fi vs Bluetooth',
      path: '/networking/mobile/basics/tethering/usb-wifi-bluetooth',
    },
  ],
};

export default Tethering;
