import type { Subpage } from '@/types/navigation';

const BriaAndLinphone: Subpage = {
  name: 'Bria and Linphone',
  subpages: [
    {
      name: 'Provisioning & Profiles',
      path: '/voip/tools/softphones/clients/bria-linphone/provisioning',
    },
    {
      name: 'Troubleshooting (sngrep/Wireshark)',
      path: '/voip/tools/softphones/clients/bria-linphone/troubleshooting',
    },
  ],
};

export default BriaAndLinphone;