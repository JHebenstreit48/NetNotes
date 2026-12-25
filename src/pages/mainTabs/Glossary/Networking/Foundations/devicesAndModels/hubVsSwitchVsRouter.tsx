import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HubVsSwitchVsRouter = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/devicesAndModels/hubVsSwitchVsRouter';

  return (
    <>
      <PageLayout>
        <PageTitle title="Hub vs Switch vs Router" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HubVsSwitchVsRouter;
