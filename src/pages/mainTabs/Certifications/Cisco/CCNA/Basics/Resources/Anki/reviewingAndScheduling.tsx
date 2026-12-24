import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReviewingAndScheduling = () => {
  const markdownFilePath = 'Certifications/Cisco/CCNA/Basics/Resources/Anki/ReviewingCardsAndScheduling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Reviewing Cards & Scheduling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReviewingAndScheduling;
