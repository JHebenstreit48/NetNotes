import type { Subpage } from '@/types/navigation';

const HardwareAndPortTypes: Subpage = {
  name: 'Hardware & Port Types',
  subpages: [
    {
      name: 'Switches and Connectors',
      path: '/networking/switching/basics/hardware-and-port-types/switches-and-connectors',
    },
    {
      name: 'Ethernet Speed History',
      path: '/networking/switching/basics/hardware-and-port-types/ethernet-speed-history',
    },
    {
      name: 'Power over Ethernet (PoE)',
      path: '/networking/switching/basics/hardware-and-port-types/power-over-ethernet',
    },
  ],
};

export default HardwareAndPortTypes;
