import type { Subpage } from '@/types/navigation';

import DataLink from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/dataLink';
import Physical from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/physical';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    DataLink,
    Physical,
  ],
};

export default Advanced;