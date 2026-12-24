import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PlaneProtectionAndSecurity = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/PlanesAndTraffic/planeProtectionAndSecurity';

  return (
    <>
      <PageLayout>
        <PageTitle title="Plane Protection & Security" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PlaneProtectionAndSecurity;
