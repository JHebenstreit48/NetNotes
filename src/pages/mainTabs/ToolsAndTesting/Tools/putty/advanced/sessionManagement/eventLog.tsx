import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EventLog = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/advanced/sessionManagement/eventLog';

  return (
    <>
      <PageLayout>
        <PageTitle title="Event Log" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EventLog;
