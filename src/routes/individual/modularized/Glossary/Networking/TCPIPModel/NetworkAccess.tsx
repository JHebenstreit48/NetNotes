import { RouteObject } from 'react-router-dom';

import DataLink from '@/routes/individual/modularized/Glossary/Networking/TCPIPModel/NetworkAccess/DataLink';
import Physical from '@/routes/individual/modularized/Glossary/Networking/TCPIPModel/NetworkAccess/Physical';

const NetworkAccess: RouteObject[] = [
  ...DataLink,
  ...Physical,
];

export default NetworkAccess;