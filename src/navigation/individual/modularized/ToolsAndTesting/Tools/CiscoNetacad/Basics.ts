import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/ToolsAndTesting/Tools/CiscoNetacad/Basics/fundamentals';
import PlatformNavigation from '@/navigation/individual/modularized/ToolsAndTesting/Tools/CiscoNetacad/Basics/platformNavigation';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    PlatformNavigation,
  ],
};

export default Basics;
