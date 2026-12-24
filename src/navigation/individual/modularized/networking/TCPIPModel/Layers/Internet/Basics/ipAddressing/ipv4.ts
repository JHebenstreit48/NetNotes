import type { Subpage } from '@/types/navigation';

const IPv4: Subpage = {
  name: 'IPv4',
  subpages: [
    {
      name: 'Address Structure',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv4/address-structure',
    },
    {
      name: 'Transmission Types',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv4/transmission-types',
    },
    {
      name: 'Types of Addresses',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv4/types-of-addresses',
    },
    {
      name: 'IPv4 Exhaustion & Transition',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv4/ipv4-exhaustion-and-transition',
    },
    {
      name: 'IPv4 vs IPv6 Comparison',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/ipv4/ipv4-vs-ipv6-comparison',
    },
  ],
};

export default IPv4;
