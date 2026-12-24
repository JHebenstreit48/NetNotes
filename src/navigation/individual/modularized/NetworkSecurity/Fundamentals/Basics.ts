import type { Subpage } from '@/types/navigation';

import Core from '@/navigation/individual/modularized/NetworkSecurity/Fundamentals/Basics/core';
import Crypto from '@/navigation/individual/modularized/NetworkSecurity/Fundamentals/Basics/crypto';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Core,
    Crypto,
  ],
};

export default Basics;
