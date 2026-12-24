import type { Subpage } from '@/types/navigation';

const SecurityAndDesign: Subpage = {
  name: 'Security & Design',
  subpages: [
    {
      name: 'VLAN Hopping Mitigation',
      path: '/networking/switching/advanced/vlans/security-and-design/vlan-hopping-mitigation',
    },
    {
      name: 'DTP Best Practices',
      path: '/networking/switching/advanced/vlans/security-and-design/dtp-best-practices',
    },
  ],
};

export default SecurityAndDesign;
