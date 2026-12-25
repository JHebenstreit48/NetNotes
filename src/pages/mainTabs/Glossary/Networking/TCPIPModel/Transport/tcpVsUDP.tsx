import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TCPVsUDP = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/Transport/tcpVsUDP';

  return (
    <>
      <PageLayout>
        <PageTitle title="TCP vs UDP" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TCPVsUDP;
