import type { Subpage } from '@/types/navigation';

const Coexistence: Subpage = {
  name: 'Radio Coexistence',
  subpages: [
    {
      name: 'Wi-Fi + Bluetooth Interaction',
      path: '/networking/mobile/advanced/coexistence/wifi-and-bluetooth',
    },
    {
      name: 'Cellular + Wi-Fi Switching',
      path: '/networking/mobile/advanced/coexistence/cellular-and-wifi-switching',
    },
  ],
};

export default Coexistence;
