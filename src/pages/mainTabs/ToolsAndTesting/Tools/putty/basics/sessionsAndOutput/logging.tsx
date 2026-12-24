import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Logging = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/basics/sessionsAndOutput/logging';

  return (
    <>
      <PageLayout>
        <PageTitle title="Logging" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Logging;
