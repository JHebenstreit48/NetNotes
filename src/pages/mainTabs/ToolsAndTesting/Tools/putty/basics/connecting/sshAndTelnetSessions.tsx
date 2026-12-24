import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SSHAndTelnetSessions = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/basics/connecting/sshAndTelnetSessions';

  return (
    <>
      <PageLayout>
        <PageTitle title="SSH & Telnet Sessions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SSHAndTelnetSessions;
