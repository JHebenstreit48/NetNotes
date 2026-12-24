import type { Subpage } from '@/types/navigation';

const Provisioning: Subpage = {
  name: 'Provisioning',
  subpages: [
    {
      name: 'Claiming & Inventory',
      path: '/networking/cloud/basics/provisioning/claiming-and-inventory',
    },
    {
      name: 'Templates & Profiles',
      path: '/networking/cloud/basics/provisioning/templates-and-profiles',
    },
  ],
};

export default Provisioning;
