import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DecksAndImportingFlashcards = () => {
  const markdownFilePath = 'Certifications/Cisco/CCNA/Basics/Resources/Anki/decksAndImportingFlashcards';

  return (
    <>
      <PageLayout>
        <PageTitle title="Decks & Importing Flashcards" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DecksAndImportingFlashcards;
