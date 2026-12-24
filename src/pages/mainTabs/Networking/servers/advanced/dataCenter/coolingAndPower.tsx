import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CoolingAndPower = () => {
  const markdownFilePath = 'Networking/servers/advanced/dataCenter/coolingAndPower';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cooling & Power" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CoolingAndPower;
