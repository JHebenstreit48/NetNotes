import type { Subpage } from '@/types/navigation';

import RealWorld from '@/navigation/individual/modularized/VoIP/Foundations/Advanced/realWorld';
import Security from '@/navigation/individual/modularized/VoIP/Foundations/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    RealWorld,
    Security,
  ],
};

export default Advanced;
