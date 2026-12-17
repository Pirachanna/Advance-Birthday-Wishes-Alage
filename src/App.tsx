import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';

export default function App() {
  return (
    <main>
      <GiftBox
        title="Oii Kutty Pisku...😘"
        invitationText="I Love You Prachu Bhuvana...💕"
        buttonLabel="Open Pannuga Papa...💋"
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel="I LOVE YOU EN ALAGE...💖"
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel="I LOVE YOU CHELLAME...💖"
        />
      </GiftBox>
    </main>
  );
}
