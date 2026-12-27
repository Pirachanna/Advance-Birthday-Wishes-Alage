import { useState } from 'react';
import GiftBox from './components/GiftBox/GiftBox.jsx';
import AtmosphereLayer from './components/GiftBox/AtmosphereLayer.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';
import { pickFreshNonWishEmojis } from './utils/romanticEmojis.ts';

export default function App() {
  const [emojis] = useState(() => pickFreshNonWishEmojis());
  const [autostart] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });

  const revealContent = (
    <BirthdayReveal
      sealMonogram="PB"
      sealLabel={`I LOVE YOU AMULU BABY...${emojis.revealLove}`}
      headingEmoji={emojis.revealHeading}
    />
  );

  if (autostart) {
    return (
      <main>
        <div className="ms-gift-root p6-gift-root">
          <AtmosphereLayer illuminated={false} showPetals={true} />
          <div className="ms-gift-stage ms-gift-stage--children">{revealContent}</div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <GiftBox
        title={`Oii En Alagu Dhevathaiyeee...${emojis.outerTitle}`}
        invitationText={`I Love You Ammoiii...${emojis.outerCaption}`}
        buttonLabel={`Ammadi Open Pannuga Alage...${emojis.openButton}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel={`I LOVE YOU EN ALAGU HERMY KUTTY...${emojis.cardLove}`}
        enableSound={false}
      >
        {revealContent}
      </GiftBox>
    </main>
  );
}
