import type { Subpage } from '@/types/navigation';

const CiscoDeskPhones: Subpage = {
  name: 'Cisco Desk Phones',
  subpages: [
    {
      name: 'Overview & Families (88xx/78xx)',
      path: '/voip/tools/deskphones/cisco/overview-families',
    },
    {
      name: 'Models Directory',
      path: '/voip/tools/deskphones/cisco/models-directory',
    },
  ],
};

export default CiscoDeskPhones;