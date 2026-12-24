import type { Subpage } from '@/types/navigation';

const ISENPS: Subpage = {
  name: 'ISE / NPS',
  subpages: [
    {
      name: 'Policy Elements & Conditions',
      path: '/access/advanced/ise-nps/policy-elements',
    },
    {
      name: 'AuthZ Flows & Results',
      path: '/access/advanced/ise-nps/authz-flows',
    },
  ],
};

export default ISENPS;
