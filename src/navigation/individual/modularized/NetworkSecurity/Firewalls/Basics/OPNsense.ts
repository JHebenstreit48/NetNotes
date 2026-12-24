import type { Subpage } from '@/types/navigation';

const OPNsense: Subpage = {
  name: 'OPNsense',
  subpages: [
    {
      name: 'Install & Setup',
      path: '/network-security/firewalls/basics/opnsense/install-setup',
    },
    {
      name: 'Core Firewall Configuration',
      path: '/network-security/firewalls/basics/opnsense/core-configuration',
    },
  ],
};

export default OPNsense;
