import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VmsVsContainers = () => {
  const markdownFilePath = 'Networking/servers/advanced/virtualization/vmsVsContainers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Virtual Machines vs Containers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VmsVsContainers;
