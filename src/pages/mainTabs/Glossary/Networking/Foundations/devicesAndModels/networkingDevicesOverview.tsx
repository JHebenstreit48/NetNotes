import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NetworkingDevicesOverview = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/devicesAndModels/networkingDevicesOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Networking Devices Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NetworkingDevicesOverview;
