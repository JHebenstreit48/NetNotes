import type { Subpage } from '@/types/navigation';

import CellularPerformance from '@/navigation/individual/modularized/networking/Mobile/Advanced/cellularPerformance';
import Bluetooth from '@/navigation/individual/modularized/networking/Mobile/Advanced/bluetooth';
import NFCSecurity from '@/navigation/individual/modularized/networking/Mobile/Advanced/nfcSecurity';
import Coexistence from '@/navigation/individual/modularized/networking/Mobile/Advanced/coexistence';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    CellularPerformance,
    Bluetooth,
    NFCSecurity,
    Coexistence,
  ],
};

export default Advanced;
