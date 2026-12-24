import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ASN1AndBERDER = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/Presentation/ASN1AndBERDER'));
const TransferSyntax = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/Presentation/TransferSyntax'));

const Presentation: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/basics/presentation/asn1-and-ber-der',
    element: <ASN1AndBERDER />,
  },
  {
    path: '/networking/legacy/osi-model/basics/presentation/transfer-syntax',
    element: <TransferSyntax />,
  },
];

export default Presentation;
