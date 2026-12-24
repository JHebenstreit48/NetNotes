import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/Mobile/Basics/fundamentals';
import Cellular from '@/navigation/individual/modularized/networking/Mobile/Basics/cellular';
import Bluetooth from '@/navigation/individual/modularized/networking/Mobile/Basics/bluetooth';
import NFC from '@/navigation/individual/modularized/networking/Mobile/Basics/nfc';
import Location from '@/navigation/individual/modularized/networking/Mobile/Basics/location';
import Tethering from '@/navigation/individual/modularized/networking/Mobile/Basics/tethering';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Cellular,
    Bluetooth,
    NFC,
    Location,
    Tethering,
  ],
};

export default Basics;
