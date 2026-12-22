import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());

  return (
    <main>
      <GiftBox
        title={`Oii En Alagu Pillaiye...${emojis.outerTitle}`}
        invitationText={`I LOVE YOU PONDATIIIIIIII...${emojis.outerCaption}`}
        buttonLabel={`Open Panri Ennavaley...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel="AMMOIII I LOVE YOU"
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel={`I LOVE YOU DI EN ALAGU THANGAME...${emojis.revealLove}`}
          headingEmoji={emojis.revealHeading}
        />
      </GiftBox>
    </main>
  );
}
