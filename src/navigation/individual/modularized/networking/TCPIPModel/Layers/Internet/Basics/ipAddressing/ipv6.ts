import type { Subpage } from '@/types/navigation';

const IPv6: Subpage = {
  name: 'IPv6',
  subpages: [
    {
      name: 'Fundamentals',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv6/fundamentals',
    },
    {
      name: 'Address Types & Scope',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv6/address-types-and-scope',
    },
    {
      name: 'ND/RA & SLAAC/DAD',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv6/nd-ra-slaac-dad',
    },
  ],
};

export default IPv6;
