import type { Subpage } from '@/types/navigation';

const ICMPAndCommands: Subpage = {
  name: 'ICMP & Commands',
  subpages: [
    {
      name: 'ICMP',
      path: '/networking/tcp-ip-model/layers/internet/basics/icmp-and-commands/icmp',
    },
    {
      name: 'ipconfig (Viewing & Renewing IP Configuration)',
      path: '/networking/tcp-ip-model/layers/internet/basics/icmp-and-commands/ipconfig',
    },
    {
      name: 'Ping & Traceroute',
      path: '/networking/tcp-ip-model/layers/internet/basics/icmp-and-commands/ping-and-traceroute',
    },
  ],
};

export default ICMPAndCommands;
