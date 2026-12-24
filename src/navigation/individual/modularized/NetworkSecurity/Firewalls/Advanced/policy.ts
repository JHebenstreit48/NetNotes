import type { Subpage } from '@/types/navigation';

const Policy: Subpage = {
  name: 'Policy & Access Control',
  subpages: [
    {
      name: 'Rule Design & Order',
      path: '/network-security/firewalls/advanced/policy/rule-design',
    },
    {
      name: 'Access Control Strategies',
      path: '/network-security/firewalls/advanced/policy/access-control-strategies',
    },
  ],
};

export default Policy;
