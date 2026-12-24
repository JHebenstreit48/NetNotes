import type { Subpage } from '@/types/navigation';

const Filters: Subpage = {
  name: 'Filters',
  subpages: [
    {
      name: 'Display',
      path: '/tools-and-testing/tools/wireshark/basics/filters/display',
    },
    {
      name: 'Capture',
      path: '/tools-and-testing/tools/wireshark/basics/filters/capture',
    },
  ],
};

export default Filters;
