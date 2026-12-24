import type { Subpage } from '@/types/navigation';

const Eight021XOverview: Subpage = {
  name: '802.1X Overview',
  subpages: [
    {
      name: 'Supplicant ↔ Authenticator',
      path: '/net-controls/advanced/8021x/supplicant-authenticator',
    },
    {
      name: 'Guest / Restricted VLANs',
      path: '/net-controls/advanced/8021x/guest-restricted-vlans',
    },
  ],
};

export default Eight021XOverview;
