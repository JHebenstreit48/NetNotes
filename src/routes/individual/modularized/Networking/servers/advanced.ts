import { RouteObject } from 'react-router-dom';

import ServerRoles from '@/routes/individual/modularized/Networking/servers/advanced/serverRoles';
import Virtualization from '@/routes/individual/modularized/Networking/servers/advanced/virtualization';
import DataCenter from '@/routes/individual/modularized/Networking/servers/advanced/dataCenter';

const Advanced: RouteObject[] = [
  ...ServerRoles,
  ...Virtualization,
  ...DataCenter,
];

export default Advanced;
