import type { Subpage } from '@/types/navigation';

const ServerRoles: Subpage = {
  name: 'Server Roles',
  subpages: [
    {
      name: 'File & Print Servers',
      path: '/networking/servers/advanced/server-roles/file-and-print-servers',
    },
    {
      name: 'DNS & DHCP Servers',
      path: '/networking/servers/advanced/server-roles/dns-and-dhcp-servers',
    },
  ],
};

export default ServerRoles;
