import { RouteObject } from 'react-router-dom';

import SimulationAnalysis from '@/routes/individual/modularized/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/SimulationAnalysis';
import ActivitiesAndAssessment from '@/routes/individual/modularized/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/ActivitiesAndAssessment';
import TemplatesAndFiles from '@/routes/individual/modularized/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/TemplatesAndFiles';
import Collaboration from '@/routes/individual/modularized/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/Collaboration';
import PerformanceAndLimits from '@/routes/individual/modularized/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/PerformanceAndLimits';

const Advanced: RouteObject[] = [
  ...SimulationAnalysis,
  ...ActivitiesAndAssessment,
  ...TemplatesAndFiles,
  ...Collaboration,
  ...PerformanceAndLimits,
];

export default Advanced;
