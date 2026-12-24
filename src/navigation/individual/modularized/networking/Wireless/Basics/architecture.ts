import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'WLAN Architecture',
  subpages: [
    {
      name: 'BSS/ESS/SSID',
      path: '/networking/wireless/basics/architecture/bss-ess-ssid',
    },
    {
      name: 'AP Modes (Local/Flex)',
      path: '/networking/wireless/basics/architecture/ap-modes',
    },
  ],
};

export default Architecture;
