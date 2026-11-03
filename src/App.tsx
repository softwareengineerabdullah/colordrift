// Color Drift - Main App Component (v2.0)

import { useState, useCallback, useEffect } from 'react';
import { GameProvider, useGame } from './store';
import { MainMenu, GameScreen, GameOverScreen, StatsScreen, SplashScreen, PrivacyPolicyScreen } from './screens';
import { AchievementPopup } from './components';
import { NotificationService } from './services/NotificationService';
import './App.css';

function AppContent() {
  const { state, backgroundColor } = useGame();
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  // Initialize notifications
  useEffect(() => {
    const notifService = NotificationService.getInstance();
    notifService.initialize();
  }, []);

  if (!splashDone) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="app" style={{ background: backgroundColor }}>
      {state.phase === 'menu' && <MainMenu />}
      {(state.phase === 'playing' || state.phase === 'doubleOrNothing') && <GameScreen />}
      {state.phase === 'gameover' && <GameOverScreen />}
      {state.phase === 'stats' && <StatsScreen />}
      {state.phase === 'privacy' && <PrivacyPolicyScreen />}
      <AchievementPopup />
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;

