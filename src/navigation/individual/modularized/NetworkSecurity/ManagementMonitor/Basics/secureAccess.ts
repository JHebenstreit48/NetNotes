import type { Subpage } from '@/types/navigation';

const SecureAccess: Subpage = {
  name: 'Secure Access',
  subpages: [
    {
      name: 'SSH',
      path: '/mgmt/basics/secure-access/ssh',
    },
    {
      name: 'SNMPv3',
      path: '/mgmt/basics/secure-access/snmpv3',
    },
  ],
};

export default SecureAccess;
