import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ActivityWizard = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/ActivitiesAndAssessment/ActivityWizard'));
const GradingAndFeedback = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/ActivitiesAndAssessment/GradingAndFeedback'));

const ActivitiesAndAssessment: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/advanced/activities-and-assessment/activity-wizard',
    element: <ActivityWizard />,
  },
  {
    path: '/tools/cisco-packet-tracer/advanced/activities-and-assessment/grading-and-feedback',
    element: <GradingAndFeedback />,
  },
];

export default ActivitiesAndAssessment;
