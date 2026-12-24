import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Basics/Fundamentals';
import StatefulAndNAT from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Basics/StatefulAndNAT';
import ZBFW from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Basics/ZBFWConcepts';
import OPNsense from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Basics/OPNsense';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    StatefulAndNAT,
    ZBFW,
    OPNsense,
  ],
};

export default Basics;
