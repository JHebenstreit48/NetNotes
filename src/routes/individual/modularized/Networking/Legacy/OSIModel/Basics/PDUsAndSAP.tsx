import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PDUNamesByLayer = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/PDUsAndSAP/PDUNamesByLayer'));
const SAPSDUPCI = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/PDUsAndSAP/SAPSDUPCI'));

const PDUsAndSAP: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/basics/pdus-and-sap/pdu-names-by-layer',
    element: <PDUNamesByLayer />,
  },
  {
    path: '/networking/legacy/osi-model/basics/pdus-and-sap/sap-sdu-pci',
    element: <SAPSDUPCI />,
  },
];

export default PDUsAndSAP;
