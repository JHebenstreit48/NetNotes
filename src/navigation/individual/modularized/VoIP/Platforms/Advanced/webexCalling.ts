import type { Subpage } from '@/types/navigation';

const WebexCalling: Subpage = {
  name: 'Webex Calling',
  subpages: [
    {
      name: 'Overview',
      path: '/voip/platforms/advanced/webex-calling/overview',
    },
    {
      name: 'Provisioning & Numbers',
      path: '/voip/platforms/advanced/webex-calling/provisioning',
    },
  ],
};

export default WebexCalling;
