import type { Subpage } from '@/types/navigation';

import ChecksAndErrors from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/dataLink/checksAndErrors';
import MTUAndFraming from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/NetworkAccess/Advanced/dataLink/mtuAndFraming';

const DataLink: Subpage = {
  name: 'Layer 2: Data Link',
  subpages: [
    ChecksAndErrors,
    MTUAndFraming,
  ],
};

export default DataLink;