import { useNavigate } from 'react-router-dom';
import { GameBoyShell } from '@/components/GameBoyShell';
import { CompanionSpeech } from '@/components/CompanionSpeech';
import { WissensnestView } from '@/components/WissensnestView';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';

export function NestPage() {
  const navigate = useNavigate();
  return (
    <GameBoyShell onB={() => navigate('/')}>
      <div className="pip2-screen">
        <PipScreenHeader kicker="Wissensnest" title="Alle Federn im Blick" />
        <WissensnestView />
        <CompanionSpeech
          text="Dein Nest wächst mit jedem Podcast. Schön gesammelt."
          size="sm"
          owlSize="sm"
        />
      </div>
    </GameBoyShell>
  );
}
