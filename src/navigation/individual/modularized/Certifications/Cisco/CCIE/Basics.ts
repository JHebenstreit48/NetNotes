import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Basics/overview';
import Tracks from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Basics/tracks';
import Written from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Basics/written';
import LabFundamentals from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Basics/labFundamentals';
import PrepFoundations from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Basics/prepFoundations';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Overview,
    Tracks,
    Written,
    LabFundamentals,
    PrepFoundations,
  ],
};

export default Basics;
