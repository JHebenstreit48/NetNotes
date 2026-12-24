import type { Subpage } from '@/types/navigation';

const ChangeOps: Subpage = {
  name: 'Change Ops',
  subpages: [
    {
      name: 'Firmware & Staging',
      path: '/networking/cloud/basics/change-ops/firmware-and-staging',
    },
    {
      name: 'Rollback & Audit',
      path: '/networking/cloud/basics/change-ops/rollback-and-audit',
    },
  ],
};

export default ChangeOps;
