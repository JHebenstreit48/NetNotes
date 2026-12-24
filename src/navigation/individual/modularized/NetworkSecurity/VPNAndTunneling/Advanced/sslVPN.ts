import type { Subpage } from '@/types/navigation';

const SSLVPN: Subpage = {
  name: 'SSL VPN',
  subpages: [
    {
      name: 'AnyConnect / Portal',
      path: '/vpn/advanced/ssl-vpn/anyconnect-portal',
    },
    {
      name: 'Split-DNS & Bookmarks',
      path: '/vpn/advanced/ssl-vpn/split-dns-bookmarks',
    },
  ],
};

export default SSLVPN;
