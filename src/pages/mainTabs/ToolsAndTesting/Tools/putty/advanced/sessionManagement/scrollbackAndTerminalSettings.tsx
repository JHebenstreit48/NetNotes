import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ScrollbackAndTerminalSettings = () => {
  const markdownFilePath = 'ToolsAndTesting/Tools/putty/advanced/sessionManagement/scrollbackAndTerminalSettings';

  return (
    <>
      <PageLayout>
        <PageTitle title="Scrollback & Terminal Settings" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ScrollbackAndTerminalSettings;
