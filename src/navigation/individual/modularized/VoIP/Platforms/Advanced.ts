import type { Subpage } from '@/types/navigation';

import AmazonConnect from '@/navigation/individual/modularized/VoIP/Platforms/Advanced/amazonConnect';
import RingCentral from '@/navigation/individual/modularized/VoIP/Platforms/Advanced/ringcentral';
import WebexCalling from '@/navigation/individual/modularized/VoIP/Platforms/Advanced/webexCalling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AmazonConnect,
    RingCentral,
    WebexCalling,
  ],
};

export default Advanced;
