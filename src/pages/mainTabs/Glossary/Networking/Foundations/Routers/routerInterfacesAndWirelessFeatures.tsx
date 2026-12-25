import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RouterInterfacesAndWirelessFeatures = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/Routers/routerInterfacesAndWirelessFeatures';

  return (
    <>
      <PageLayout>
        <PageTitle title="Router Interfaces & Wireless Features" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RouterInterfacesAndWirelessFeatures;
