import type { Subpage } from '@/types/navigation';

import ServerRoles from '@/navigation/individual/modularized/networking/Servers/Advanced/serverRoles';
import Virtualization from '@/navigation/individual/modularized/networking/Servers/Advanced/virtualization';
import DataCenter from '@/navigation/individual/modularized/networking/Servers/Advanced/dataCenter';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ServerRoles,
    Virtualization,
    DataCenter,
  ],
};

export default Advanced;
