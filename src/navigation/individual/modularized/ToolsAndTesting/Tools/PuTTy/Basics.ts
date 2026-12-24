import type { Subpage } from '@/types/navigation';

import Connecting from '@/navigation/individual/modularized/ToolsAndTesting/Tools/PuTTy/Basics/connecting';
import SessionsAndOutput from '@/navigation/individual/modularized/ToolsAndTesting/Tools/PuTTy/Basics/sessionsAndOutput';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Connecting,
    SessionsAndOutput,
  ],
};

export default Basics;
