import type { Subpage } from '@/types/navigation';

const Bluetooth: Subpage = {
  name: 'Bluetooth Troubleshooting',
  subpages: [
    {
      name: 'Common Pairing Issues',
      path: '/networking/mobile/advanced/bluetooth/common-pairing-issues',
    },
    {
      name: 'Interference & Dropouts',
      path: '/networking/mobile/advanced/bluetooth/interference-and-dropouts',
    },
  ],
};

export default Bluetooth;
