import type { Subpage } from '@/types/navigation';

const SiteToSite: Subpage = {
  name: 'Site-to-Site',
  subpages: [
    {
      name: 'IPsec/IKEv2 Overview',
      path: '/vpn/basics/site-to-site/ipsec-ikev2',
    },
    {
      name: 'Crypto Maps & VTIs',
      path: '/vpn/basics/site-to-site/crypto-maps-vtis',
    },
  ],
};

export default SiteToSite;
