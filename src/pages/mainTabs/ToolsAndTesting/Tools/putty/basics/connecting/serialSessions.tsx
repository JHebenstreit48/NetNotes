import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SerialSessions = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/basics/connecting/serialSessions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Serial Sessions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SerialSessions;
