import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SpecialCommands = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/advanced/securityAndSpecialCommands/specialCommands';

  return (
    <>
      <PageLayout>
        <PageTitle title="Special Commands" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SpecialCommands;
