import type { Subpage } from '@/types/navigation';

const RemoteAccess: Subpage = {
  name: 'Remote Access',
  subpages: [
    {
      name: 'SSH',
      path: '/networking/tcp-ip-model/layers/application/advanced/remote-access/ssh',
    },
    {
      name: 'Best Practices',
      path: '/networking/tcp-ip-model/layers/application/advanced/remote-access/ssh-best-practices',
    },
  ],
};

export default RemoteAccess;
