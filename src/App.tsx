import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());

  return (
    <main>
      <GiftBox
        title={`Ammadiyooo...${emojis.outerTitle}`}
        invitationText={`Moiii I Love You...${emojis.outerCaption}`}
        buttonLabel={`Open Pannuga PB...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel={`MA I LOVE YOU...${emojis.cardLove}`}
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel="I LOVE YOU DI EN ALAGU CHELLAME"
          headingEmoji={emojis.revealHeading}
        />
      </GiftBox>
    </main>
  );
}
