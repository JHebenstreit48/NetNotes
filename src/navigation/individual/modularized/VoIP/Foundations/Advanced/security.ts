import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security Overview',
  subpages: [
    {
      name: 'TLS and SRTP at a High Level',
      path: '/voip/introduction/advanced/security/tls-srtp-overview',
    },
    {
      name: 'SBCs and Edge Design',
      path: '/voip/introduction/advanced/security/sbcs-and-edge-design',
    },
  ],
};

export default Security;
