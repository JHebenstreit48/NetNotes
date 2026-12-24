import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SavingSessions = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/basics/sessionsAndOutput/savingSessions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Saving Sessions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SavingSessions;
