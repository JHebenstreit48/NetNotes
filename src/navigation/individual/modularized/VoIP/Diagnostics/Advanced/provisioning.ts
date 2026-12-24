import type { Subpage } from '@/types/navigation';

const Provisioning: Subpage = {
  name: 'Provisioning',
  subpages: [
    {
      name: 'DHCP Options & Voice VLANs',
      path: '/voip/diagnostics/advanced/provisioning/dhcp-voice-vlans',
    },
    {
      name: 'TFTP/HTTP(S) Servers & File Layouts',
      path: '/voip/diagnostics/advanced/provisioning/servers-file-layouts',
    },
  ],
};

export default Provisioning;
