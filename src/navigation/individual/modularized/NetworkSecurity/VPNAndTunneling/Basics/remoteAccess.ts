import type { Subpage } from '@/types/navigation';

const RemoteAccess: Subpage = {
  name: 'Remote Access',
  subpages: [
    {
      name: 'Split Tunneling',
      path: '/vpn/basics/remote-access/split-tunneling',
    },
    {
      name: 'Auth Options (MFA, SAML)',
      path: '/vpn/basics/remote-access/auth-options',
    },
  ],
};

export default RemoteAccess;
