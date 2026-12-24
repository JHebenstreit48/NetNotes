export const config = {
  // Where the page files live
  pagesRoot: 'src/pages/mainTabs',

  // Folder names that are not the same in every project
  folders: {
    navTopics: 'individual/Topics', // inside src/navigation
    topicRoutes: 'individual/FullRoutes', // inside src/routes
    tabRoutes: 'Sections', // inside src/routes
  },

  // List of finished notes, published by the back end repo
  notesList: 'https://raw.githubusercontent.com/JHebenstreit48/NetNotes-API/main/sitemap.json',

  // Main tab name in the menu -> folder name on disk
  // prettier-ignore
  sectionNameMap: {
    'Networking': 'Networking',
    'Network Security': 'NetworkSecurity',
    'VoIP': 'VoIP',
    'Certifications': 'Certifications',
    'Tools & Testing': 'ToolsAndTesting/Tools',
    'Glossary & Resources': 'Glossary',
  } as Record<string, string>,

  // Topic or group name in the menu -> folder name on disk
  // (only needed when the two do not match)
  groupFolderNameMap: {
    'TCP/IP Model': 'TCPIPModel',
    'Layer 2: Data Link': 'DataLink',
    'Layer 1: Physical': 'Physical',
    'PuTTY': 'putty',
  } as Record<string, string>,

  // Extra folders to add after a topic. The menu already includes
  // "Layers" for TCP/IP, so nothing is needed here now.
  topicFsPrefixMap: {} as Record<string, string[]>,

  // Generic page names get their group added to the page title,
  // for example "Fundamentals - Introduction"
  genericLeafNames: new Set([
    'Introduction',
    'Overview',
    'Basics',
    'Fundamentals',
    'Getting Started',
    'Setup',
  ]),

  // Safety limit (change it for one run with --limit)
  defaultLimit: 10_000,
};