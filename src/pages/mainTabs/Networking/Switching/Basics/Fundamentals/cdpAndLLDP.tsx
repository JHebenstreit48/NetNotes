import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CDPAndLLDP = () => {
  const markdownFilePath = 'Networking/Switching/Basics/Fundamentals/cdpAndLLDP';

  return (
    <>
      <PageLayout>
        <PageTitle title="CDP & LLDP" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CDPAndLLDP;
