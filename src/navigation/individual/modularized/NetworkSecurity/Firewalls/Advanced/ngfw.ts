import type { Subpage } from '@/types/navigation';

const NGFW: Subpage = {
  name: 'NGFW Features',
  subpages: [
    {
      name: 'App-ID / IPS / URL',
      path: '/network-security/firewalls/advanced/ngfw/appid-ips-url',
    },
    {
      name: 'SSL/TLS Decryption',
      path: '/network-security/firewalls/advanced/ngfw/ssl-tls-decryption',
    },
  ],
};

export default NGFW;
