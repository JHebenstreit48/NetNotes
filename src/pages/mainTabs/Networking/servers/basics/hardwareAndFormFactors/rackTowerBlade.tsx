import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RackTowerBlade = () => {
  const markdownFilePath = 'Networking/servers/basics/hardwareAndFormFactors/rackTowerBlade';

  return (
    <>
      <PageLayout>
        <PageTitle title="Rack, Tower, and Blade Servers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RackTowerBlade;
