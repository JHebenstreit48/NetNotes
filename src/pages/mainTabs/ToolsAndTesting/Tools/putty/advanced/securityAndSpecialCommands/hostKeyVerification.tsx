import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HostKeyVerification = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/advanced/securityAndSpecialCommands/hostKeyVerification';

  return (
    <>
      <PageLayout>
        <PageTitle title="Host Key Verification" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HostKeyVerification;
