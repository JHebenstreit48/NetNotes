import type { Subpage } from '@/types/navigation';

import Connecting from '@/navigation/individual/modularized/ToolsAndTesting/Tools/TeraTerm/Basics/connecting';
import Logging from '@/navigation/individual/modularized/ToolsAndTesting/Tools/TeraTerm/Basics/logging';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Connecting,
    Logging,
  ],
};

export default Basics;
