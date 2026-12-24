import type { Subpage } from '@/types/navigation';

const Logging: Subpage = {
  name: 'Logging',
  subpages: [
    {
      name: 'Syslog',
      path: '/mgmt/basics/logging/syslog',
    },
    {
      name: 'Time & NTP',
      path: '/mgmt/basics/logging/ntp',
    },
  ],
};

export default Logging;
