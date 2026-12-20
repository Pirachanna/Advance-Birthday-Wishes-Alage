import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());

  return (
    <main>
      <GiftBox
        title={`Oii En Alagu Chellame...${emojis.outerTitle}`}
        invitationText={`I Love You Amulu Baby...${emojis.outerCaption}`}
        buttonLabel={`Open Pannuga Bhuvaneswari...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel={`I LOVE YOU AMMOIII...${emojis.cardLove}`}
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel={`I LOVE YOU DI EN ALAGIYE...${emojis.revealLove}`}
          headingEmoji={emojis.revealHeading}
        />
      </GiftBox>
    </main>
  );
}
