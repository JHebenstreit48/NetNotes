import type { Subpage } from '@/types/navigation';

import FragmentationAndMTU from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Advanced/fragmentationAndMTU';
import NATAndPAT from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Advanced/natAndPAT';
import MulticastFundamentals from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Advanced/multicastFundamentals';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    FragmentationAndMTU,
    NATAndPAT,
    MulticastFundamentals,
  ],
};

export default Advanced;
