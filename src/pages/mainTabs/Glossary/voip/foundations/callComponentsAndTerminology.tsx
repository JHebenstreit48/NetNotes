import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CallComponentsAndTerminology = () => {
  const markdownFilePath = 'Glossary/voip/foundations/callComponentsAndTerminology';

  return (
    <>
      <PageLayout>
        <PageTitle title="Call Components & Terminology" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CallComponentsAndTerminology;
