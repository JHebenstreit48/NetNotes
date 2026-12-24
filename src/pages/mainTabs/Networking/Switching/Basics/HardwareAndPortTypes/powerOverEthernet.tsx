import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PowerOverEthernet = () => {
  const markdownFilePath = 'Networking/Switching/Basics/HardwareAndPortHistory/PowerOverEthernet';

  return (
    <>
      <PageLayout>
        <PageTitle title="Power over Ethernet (PoE)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PowerOverEthernet;
