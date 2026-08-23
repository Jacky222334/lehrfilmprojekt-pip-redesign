import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import { GameBoyShell } from '@/components/GameBoyShell';
import { PodcastPlayer } from '@/components/PodcastPlayer';
import { PipScreenHeader } from '@/components/pip2/PipScreenHeader';
import { podcastEpisodes } from '@/data/podcast';
import { markModuleDone } from '@/lib/progress';

export function PodcastPage() {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(podcastEpisodes[0].id);
  const episode = useMemo(
    () => podcastEpisodes.find((item) => item.id === selectedId) ?? podcastEpisodes[0],
    [selectedId],
  );

  const handleBack = () => {
    markModuleDone('podcast');
    navigate('/');
  };

  return (
    <GameBoyShell onB={handleBack}>
      <div className="pod-page pip2-screen">
        <PipScreenHeader kicker="Sammlung" title="Alle Podcasts" />
        <div className="pod-rack">
          {podcastEpisodes.map((item) => {
            const active = item.id === episode.id;
            const isSpecial = item.id === 'podcast-05-drei-kaestchen';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`pod-cart${active ? ' is-on' : ''}${isSpecial ? ' pod-cart--special' : ''}`}
                aria-pressed={active}
                aria-label={`${item.title}, ${item.duration}`}
              >
                <span className="pod-cart-ridges" aria-hidden />
                <span className="lcd-text pod-cart-mark">{isSpecial ? 'Sonderpodcast' : 'PIP Cast'}</span>
                <span className="pod-cart-label">
                  <span className="lcd-text pod-cart-time">{item.duration}</span>
                  <span className="pod-cart-title">{item.title}</span>
                  <Play size={10} className="pod-cart-play" aria-hidden />
                </span>
              </button>
            );
          })}
        </div>
        <PodcastPlayer episode={episode} className="pod-now" />
      </div>
    </GameBoyShell>
  );
}
