import { useState } from 'react';
import { BOARD_TILES } from './data/boardData';
import type { Player } from './types/game';
import { SetupModal } from './components/Modals/SetupModal';
import { Board } from './components/Board';

export function App() {
  const [players, setPlayers] = useState<Player[] | null>(null);

  if (!players) {
    return <SetupModal onStartGame={setPlayers} />;
  }

  return (
    <Board
      tiles={BOARD_TILES}
      players={players}
      onResetSetup={() => setPlayers(null)}
    />
  );
}

export default App;
