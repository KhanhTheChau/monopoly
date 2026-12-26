import { useState } from 'react';
import { Box } from 'lucide-react';
import { useGameStore } from './store/gameStore';
import { SetupModal } from './components/Modals/SetupModal';
import { Board } from './components/Board';
import { Board3D } from './v2/Board3D';
import { ActionModal } from './components/Modals/ActionModal';
import { AirportModal } from './components/Modals/AirportModal';
import { CardModal } from './components/Modals/CardModal';
import { VictoryModal } from './components/Modals/VictoryModal';
import { DebugPanel } from './components/DebugPanel';

export function App() {
  const { phase, startGame } = useGameStore();
  const [is3D, setIs3D] = useState<boolean>(
    () => window.location.pathname === '/v2'
  );

  const toggleMode = (next3D: boolean) => {
    setIs3D(next3D);
    window.history.replaceState(null, '', next3D ? '/v2' : '/');
  };

  if (phase === 'SETUP') {
    return <SetupModal onStartGame={startGame} />;
  }

  return (
    <>
      {!is3D && (
        <button
          onClick={() => toggleMode(true)}
          className="fixed bottom-3 left-3 z-40 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black shadow-lg cursor-pointer"
        >
          <Box className="w-3.5 h-3.5" />
          Chế độ 3D (v2)
        </button>
      )}

      {is3D ? (
        <Board3D onSwitchTo2D={() => toggleMode(false)} />
      ) : (
        <Board />
      )}

      <ActionModal />
      <AirportModal />
      <CardModal />
      <VictoryModal />
      <DebugPanel />
    </>
  );
}

export default App;
