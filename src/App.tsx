import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());

  return (
    <main>
      <GiftBox
        title={`Oii En Kutty Alagi...${emojis.outerTitle}`}
        invitationText={`I Love You Ammu Kutty...${emojis.outerCaption}`}
        buttonLabel={`Open Pannuga Chellame...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel="I LOVE YOU HERMY ALAGI...🥰"
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel="AMMADI I LOVE YOU...💋"
          headingEmoji={emojis.revealHeading}
        />
      </GiftBox>
    </main>
  );
}
