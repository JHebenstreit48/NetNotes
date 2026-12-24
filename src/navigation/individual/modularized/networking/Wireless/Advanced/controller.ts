import type { Subpage } from '@/types/navigation';

const Controller: Subpage = {
  name: 'Controller Ops (Non-Cloud)',
  subpages: [
    {
      name: 'WLC Basics',
      path: '/networking/wireless/advanced/controller/wlc-basics',
    },
    {
      name: 'CAPWAP Join & Tunnel',
      path: '/networking/wireless/advanced/controller/capwap-join-and-tunnel',
    },
  ],
};

export default Controller;
