import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());

  return (
    <main>
      <GiftBox
        title={`Oii En Alagu Kutty Papa...${emojis.outerTitle}`}
        invitationText={`I Love You Bhuvaneswariii Papa...${emojis.outerCaption}`}
        buttonLabel={`Open Panri Ivaley...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel={`I LOVE YOU BHUVANA...${emojis.cardLove}`}
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel={`I LOVE YOU BUJJI KUTTY...${emojis.revealLove}`}
          headingEmoji={emojis.revealHeading}
        />
      </GiftBox>
    </main>
  );
}
