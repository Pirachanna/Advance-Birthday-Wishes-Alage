import GiftBox from './components/GiftBox/GiftBox.jsx';
import BirthdayReveal from './components/BirthdayReveal/BirthdayReveal.jsx';

export default function App() {
  return (
    <main>
      <GiftBox
        title="Oii En Alagiye...🥰"
        invitationText="I Love You Di En Alagu Dhevatha Chella Thanga Peralagi Pondatiyeee...💋"
        buttonLabel="Open Panri Ennavaley...😍"
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel="I LOVE YOU PONDATIII...💖"
        enableSound={false}
      >
        <BirthdayReveal
          sealMonogram="PB"
          sealLabel="I LOVE YOU PAPA...💖"
        />
      </GiftBox>
    </main>
  );
}
