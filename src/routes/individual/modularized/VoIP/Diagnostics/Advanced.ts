import { RouteObject } from 'react-router-dom';

import MediaQuality from '@/routes/individual/modularized/VoIP/Diagnostics/Advanced/MediaQuality';
import Signaling from '@/routes/individual/modularized/VoIP/Diagnostics/Advanced/Signaling';
import Provisioning from '@/routes/individual/modularized/VoIP/Diagnostics/Advanced/Provisioning';
import TLSAndSRTPSecurity from '@/routes/individual/modularized/VoIP/Diagnostics/Advanced/TLSAndSRTPSecurity';

const Advanced: RouteObject[] = [
  ...MediaQuality,
  ...Signaling,
  ...Provisioning,
  ...TLSAndSRTPSecurity,
];

export default Advanced;
