import { RouteObject } from 'react-router-dom';

import CCNA from '@/routes/individual/FullRoutes/Certifications/Cisco/CCNA';
import CCNP from '@/routes/individual/FullRoutes/Certifications/Cisco/ccnp';
import CCIE from '@/routes/individual/FullRoutes/Certifications/Cisco/ccie';
import DevNet from '@/routes/individual/FullRoutes/Certifications/Cisco/devnet';

const Cisco: RouteObject[] = [
    ...CCNA,
    ...CCNP,
    ...CCIE,
    ...DevNet,
];

export default Cisco;