import type { Subpage } from '@/types/navigation';

const Roaming: Subpage = {
  name: 'Roaming',
  subpages: [
    {
      name: '802.11k/v/r',
      path: '/networking/wireless/advanced/roaming/80211kvr',
    },
    {
      name: 'Fast Transition Notes',
      path: '/networking/wireless/advanced/roaming/fast-transition-notes',
    },
  ],
};

export default Roaming;
