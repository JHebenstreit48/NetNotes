import type { Subpage } from '@/types/navigation';

const Connectivity: Subpage = {
  name: 'Connectivity',
  subpages: [
    {
      name: 'Cloud/NAT/Bridging',
      path: '/tools-and-testing/tools/gns3/advanced/connectivity/cloud-nat-bridging',
    },
    {
      name: 'Host/Internet Access',
      path: '/tools-and-testing/tools/gns3/advanced/connectivity/host-and-internet-access',
    },
  ],
};

export default Connectivity;
