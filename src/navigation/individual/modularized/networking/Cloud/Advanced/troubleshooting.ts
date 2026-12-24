import type { Subpage } from '@/types/navigation';

const Troubleshooting: Subpage = {
  name: 'Troubleshooting',
  subpages: [
    {
      name: 'Logs & Event Correlation',
      path: '/networking/cloud/advanced/troubleshooting/logs-and-event-correlation',
    },
    {
      name: 'Remote Packet Capture',
      path: '/networking/cloud/advanced/troubleshooting/remote-packet-capture',
    },
  ],
};

export default Troubleshooting;
