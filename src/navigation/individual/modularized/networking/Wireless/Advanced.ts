import type { Subpage } from '@/types/navigation';

import RFPerformance from '@/navigation/individual/modularized/networking/Wireless/Advanced/rfPerformance';
import Roaming from '@/navigation/individual/modularized/networking/Wireless/Advanced/roaming';
import QoS from '@/navigation/individual/modularized/networking/Wireless/Advanced/qos';
import Controller from '@/navigation/individual/modularized/networking/Wireless/Advanced/controller';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    RFPerformance,
    Roaming,
    QoS,
    Controller,
  ],
};

export default Advanced;
