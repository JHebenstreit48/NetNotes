import type { Subpage } from '@/types/navigation';

const Standard: Subpage = {
  name: 'Standard ACLs',
  subpages: [
    {
      name: 'Basics',
      path: '/acls/basics/standard/basics',
    },
    {
      name: 'Syntax',
      path: '/acls/basics/standard/syntax',
    },
    {
      name: 'Placement',
      path: '/acls/basics/standard/placement',
    },
  ],
};

export default Standard;
