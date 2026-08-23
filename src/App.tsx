import type { ReactNode } from 'react';
import { HashRouter, Navigate, Routes, Route } from 'react-router-dom';
import { IntroPage } from '@/pages/IntroPage';
import { FilmPage } from '@/pages/FilmPage';
import { TrainingPage } from '@/pages/TrainingPage';
import { QuizPage } from '@/pages/QuizPage';
import { PodcastPage } from '@/pages/PodcastPage';
import { NestPage } from '@/pages/NestPage';
import { MangaPage } from '@/pages/MangaPage';
import { FourEarsGamePage } from '@/pages/FourEarsGamePage';
import { useSession } from '@/hooks/useSession';
import { usePipTheme } from '@/design/usePipTheme';
import { PipStyleLab } from '@/components/pip2/PipStyleLab';

function RequireAuth({ children }: { children: ReactNode }) {
  const session = useSession();
  if (!session) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function App() {
  const { styleLabEnabled } = usePipTheme();

  return (
    <HashRouter>
      <div className="gb-stage [&_>_*]:h-full [&_>_*]:min-h-0 [&_>_*]:flex [&_>_*]:flex-col">
        <Routes>
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/" element={<IntroPage />} />
          <Route path="/film" element={<RequireAuth><FilmPage /></RequireAuth>} />
          <Route path="/quiz" element={<RequireAuth><QuizPage /></RequireAuth>} />
          <Route path="/agent" element={<RequireAuth><TrainingPage /></RequireAuth>} />
          <Route path="/podcast" element={<RequireAuth><PodcastPage /></RequireAuth>} />
          <Route path="/ohren" element={<RequireAuth><FourEarsGamePage /></RequireAuth>} />
          <Route path="/nest" element={<RequireAuth><NestPage /></RequireAuth>} />
          <Route path="/manga" element={<RequireAuth><MangaPage /></RequireAuth>} />
          <Route path="/flur" element={<Navigate to="/film" replace />} />
          <Route path="/raum/:roomId/film" element={<Navigate to="/film" replace />} />
          <Route path="/raum/:roomId/quiz" element={<Navigate to="/quiz" replace />} />
          <Route path="/raum/:roomId/agent" element={<Navigate to="/agent" replace />} />
          <Route path="/raum/:roomId/podcast" element={<Navigate to="/podcast" replace />} />
          <Route path="/raum/:roomId" element={<Navigate to="/" replace />} />
          {styleLabEnabled && (
            <Route path="/style-lab" element={<RequireAuth><PipStyleLab /></RequireAuth>} />
          )}
          <Route path="*" element={<IntroPage />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
