import type { Subpage } from '@/types/navigation';

const Extended: Subpage = {
  name: 'Extended ACLs',
  subpages: [
    {
      name: 'Basics',
      path: '/acls/advanced/extended/basics',
    },
    {
      name: 'Syntax',
      path: '/acls/advanced/extended/syntax',
    },
    {
      name: 'Placement',
      path: '/acls/advanced/extended/placement',
    },
  ],
};

export default Extended;
