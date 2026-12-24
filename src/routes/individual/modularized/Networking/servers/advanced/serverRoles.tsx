import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FileAndPrintServers = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/serverRoles/fileAndPrintServers'));
const DNSAndDHCPServers = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/serverRoles/dnsAndDHCPServers'));

const ServerRoles: RouteObject[] = [
  {
    path: '/networking/servers/advanced/server-roles/file-and-print-servers',
    element: <FileAndPrintServers />,
  },
  {
    path: '/networking/servers/advanced/server-roles/dns-and-dhcp-servers',
    element: <DNSAndDHCPServers />,
  },
];

export default ServerRoles;
