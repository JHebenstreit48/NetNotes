import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Certifications/Cisco/CCNA/Basics/Resources/Anki/Introduction'));
const ReviewingAndScheduling = lazy(() => import('@/pages/mainTabs/Certifications/Cisco/CCNA/Basics/Resources/Anki/reviewingAndScheduling'));
const DecksAndImportingFlashcards = lazy(() => import('@/pages/mainTabs/Certifications/Cisco/CCNA/Basics/Resources/Anki/decksAndImportingFlashcards'));

const Anki: RouteObject[] = [
  {
    path: '/certifications/cisco/ccna/basics/resources/anki/introduction',
    element: <Introduction />,
  },
  {
    path: '/certifications/cisco/ccna/basics/resources/anki/reviewing-and-scheduling',
    element: <ReviewingAndScheduling />,
  },
  {
    path: '/certifications/cisco/ccna/basics/resources/anki/deck-management-and-settings/decks-and-importing-flashcards',
    element: <DecksAndImportingFlashcards />,
  },
];

export default Anki;