import type { Subpage } from '@/types/navigation';

const Telnet: Subpage = {
  name: 'Telnet',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/legacy/protocols-and-statuses/basics/telnet/introduction',
    },
    {
      name: 'Migrate to SSH',
      path: '/networking/legacy/protocols-and-statuses/basics/telnet/migrate-to-ssh',
    },
    {
      name: 'SSH Cutover Playbook',
      path: '/networking/legacy/protocols-and-statuses/basics/telnet/ssh-cutover-playbook',
    },
  ],
};

export default Telnet;
