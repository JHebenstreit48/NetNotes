import type { Subpage } from '@/types/navigation';

const SubnettingAndGateways: Subpage = {
  name: 'Subnetting & Gateways',
  subpages: [
    {
      name: 'Subnet Masks & CIDR',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/subnetting-and-gateways/subnet-masks-and-cidr',
    },
    {
      name: 'Broadcast Domains & Segmentation',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/subnetting-and-gateways/broadcast-domains-and-segmentation',
    },
    {
      name: 'Default Gateway & Routing Tables',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/subnetting-and-gateways/default-gateway-and-routing-tables',
    },
    {
      name: 'IPv4 Subnetting',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/subnetting-and-gateways/ipv4-subnetting',
    },
    {
      name: 'IPv6 Subnetting',
      path: '/networking/tcp-ip-model/layers/internet/basics/ip-addressing/subnetting-and-gateways/ipv6-subnetting',
    },
  ],
};

export default SubnettingAndGateways;
