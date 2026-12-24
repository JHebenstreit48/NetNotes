import type { Subpage } from '@/types/navigation';

import NetworkServices from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Application/Advanced/NetworkServices';
import RemoteAccess from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Application/Advanced/remoteAccess';
import UserData from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Application/Advanced/userData';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    NetworkServices,
    RemoteAccess,
    UserData,
  ],
};

export default Advanced;
