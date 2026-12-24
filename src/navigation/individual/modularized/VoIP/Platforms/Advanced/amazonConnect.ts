import type { Subpage } from '@/types/navigation';

const AmazonConnect: Subpage = {
  name: 'Amazon Connect',
  subpages: [
    {
      name: 'Overview',
      path: '/voip/platforms/advanced/amazon-connect/overview',
    },
    {
      name: 'Contact Flows & Routing',
      path: '/voip/platforms/advanced/amazon-connect/contact-flows',
    },
  ],
};

export default AmazonConnect;
