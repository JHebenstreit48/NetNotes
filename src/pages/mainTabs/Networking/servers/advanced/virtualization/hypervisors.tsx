import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Hypervisors = () => {
  const markdownFilePath = 'Networking/servers/advanced/virtualization/hypervisors';

  return (
    <>
      <PageLayout>
        <PageTitle title="Hypervisors (Type 1 vs Type 2)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Hypervisors;
