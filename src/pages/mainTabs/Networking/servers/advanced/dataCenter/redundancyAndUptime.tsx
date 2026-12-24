import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RedundancyAndUptime = () => {
  const markdownFilePath = 'Networking/servers/advanced/dataCenter/redundancyAndUptime';

  return (
    <>
      <PageLayout>
        <PageTitle title="Redundancy & Uptime" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RedundancyAndUptime;
