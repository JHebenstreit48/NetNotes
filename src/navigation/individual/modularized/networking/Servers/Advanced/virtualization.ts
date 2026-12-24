import type { Subpage } from '@/types/navigation';

const Virtualization: Subpage = {
  name: 'Virtualization',
  subpages: [
    {
      name: 'Hypervisors (Type 1 vs Type 2)',
      path: '/networking/servers/advanced/virtualization/hypervisors',
    },
    {
      name: 'Virtual Machines vs Containers',
      path: '/networking/servers/advanced/virtualization/vms-vs-containers',
    },
  ],
};

export default Virtualization;
