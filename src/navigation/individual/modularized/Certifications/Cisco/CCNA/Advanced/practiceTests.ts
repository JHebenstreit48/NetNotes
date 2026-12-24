import type { Subpage } from '@/types/navigation';

const PracticeTests: Subpage = {
  name: 'Practice Tests',
  subpages: [
    {
      name: 'Boson',
      path: '/certifications/cisco/ccna/advanced/practice-tests/boson',
    },
    {
      name: 'MeasureUp',
      path: '/certifications/cisco/ccna/advanced/practice-tests/measureup',
    },
  ],
};

export default PracticeTests;
