import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Glossary/Networking/Foundations/Fundamentals';
import Routers from '@/routes/individual/modularized/Glossary/Networking/Foundations/Routers';
import DevicesAndModels from '@/routes/individual/modularized/Glossary/Networking/Foundations/devicesAndModels';

const Foundations: RouteObject[] = [
    ...Fundamentals,
    ...Routers,
    ...DevicesAndModels,
];

export default Foundations;