import { useGameStore } from './store/gameStore';
import { SetupModal } from './components/Modals/SetupModal';
import { Board } from './components/Board';
import { ActionModal } from './components/Modals/ActionModal';
import { AirportModal } from './components/Modals/AirportModal';
import { CardModal } from './components/Modals/CardModal';
import { VictoryModal } from './components/Modals/VictoryModal';
import { DebugPanel } from './components/DebugPanel';

export function App() {
  const { phase, startGame } = useGameStore();

  if (phase === 'SETUP') {
    return <SetupModal onStartGame={startGame} />;
  }

  return (
    <>
      <Board />
      <ActionModal />
      <AirportModal />
      <CardModal />
      <VictoryModal />
      <DebugPanel />
    </>
  );
}

export default App;
