import { create } from 'zustand';
import type {
  Card,
  GameEvent,
  GamePhase,
  Player,
  Tile,
  WinCondition,
} from '../types/game';
import { BOARD_TILES } from '../data/boardData';
import { CHARACTERS } from '../data/charactersData';
import { CHANCE_CARDS, CHEST_CARDS } from '../data/cardsData';
import {
  calculateBuildCost,
  calculateRent,
  calculateSellValue,
  calculateTakeoverCost,
} from '../utils/rentCalculator';
import { checkWinCondition } from '../utils/winChecker';

interface GameStore {
  phase: GamePhase;
  players: Player[];
  tiles: Tile[];
  currentPlayerIndex: number;
  dice: [number, number];
  activeCard: Card | null;
  winner: Player | null;
  winCondition: WinCondition | null;
  logs: GameEvent[];

  startGame: (players: Player[]) => void;
  resetGame: () => void;
  rollDice: (debugDice?: [number, number]) => void;
  payJailFine: () => void;
  completeMove: () => void;
  buyProperty: () => void;
  upgradeProperty: () => void;
  takeoverProperty: () => void;
  flyToTile: (targetTileId: number) => void;
  resolveCard: () => void;
  skipAction: () => void;
  nextTurn: () => void;
}

function createLog(message: string, type: GameEvent['type'] = 'INFO'): GameEvent {
  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
    message,
    type,
  };
}

/**
 * Xử lý thanh toán nợ: nếu thiếu tiền, tự động bán tài sản từ giá trị thu hồi thấp -> cao.
 * Nếu vẫn thiếu -> Phá sản, trả toàn bộ tiền còn lại cho chủ nợ (nếu có).
 */
function processPayment(
  playerIndex: number,
  amountDue: number,
  players: Player[],
  tiles: Tile[],
  logs: GameEvent[],
  creditorId?: string
): { players: Player[]; tiles: Tile[]; logs: GameEvent[]; wentBankrupt: boolean } {
  const nextPlayers = players.map((p) => ({ ...p }));
  const nextTiles = tiles.map((t) => ({ ...t }));
  const nextLogs = [...logs];
  const debtor = nextPlayers[playerIndex];

  if (debtor.money < amountDue) {
    // Sắp xếp tài sản của người nợ theo giá trị thu hồi tăng dần
    const ownedTiles = nextTiles
      .filter((t) => t.ownerId === debtor.id && t.level > 0)
      .sort((a, b) => calculateSellValue(a) - calculateSellValue(b));

    for (const tile of ownedTiles) {
      if (debtor.money >= amountDue) break;
      const sellValue = calculateSellValue(tile);
      debtor.money += sellValue;
      const target = nextTiles[tile.id];
      target.ownerId = null;
      target.level = 0;
      nextLogs.push(
        createLog(`${debtor.name} bán ${tile.name} thu hồi +$${sellValue}.`, 'MONEY')
      );
    }
  }

  if (debtor.money >= amountDue) {
    debtor.money -= amountDue;
    if (creditorId) {
      const creditor = nextPlayers.find((p) => p.id === creditorId);
      if (creditor) creditor.money += amountDue;
    }
    return { players: nextPlayers, tiles: nextTiles, logs: nextLogs, wentBankrupt: false };
  }

  // Phá sản
  const remainingCash = Math.max(0, debtor.money);
  debtor.money = 0;
  debtor.isBankrupt = true;
  debtor.doubleCount = 0;

  if (creditorId && remainingCash > 0) {
    const creditor = nextPlayers.find((p) => p.id === creditorId);
    if (creditor) creditor.money += remainingCash;
  }

  // Giải phóng toàn bộ đất còn lại (nếu còn)
  for (const t of nextTiles) {
    if (t.ownerId === debtor.id) {
      t.ownerId = null;
      t.level = 0;
    }
  }

  nextLogs.push(createLog(`💥 ${debtor.name} đã PHÁ SẢN!`, 'JAIL'));
  return { players: nextPlayers, tiles: nextTiles, logs: nextLogs, wentBankrupt: true };
}

function getPassGoAmount(player: Player): { total: number; bonus: number } {
  const char = CHARACTERS.find((c) => c.id === player.characterId);
  const bonus = char?.onPassGoBonus ?? 0;
  return { total: 300 + bonus, bonus };
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'SETUP',
  players: [],
  tiles: BOARD_TILES.map((t) => ({ ...t })),
  currentPlayerIndex: 0,
  dice: [1, 1],
  activeCard: null,
  winner: null,
  winCondition: null,
  logs: [],

  startGame: (players) => {
    set({
      phase: 'ROLL_DICE',
      players: players.map((p) => ({ ...p })),
      tiles: BOARD_TILES.map((t) => ({ ...t })),
      currentPlayerIndex: 0,
      dice: [1, 1],
      activeCard: null,
      winner: null,
      winCondition: null,
      logs: [createLog('🎮 Trận đấu bắt đầu! Lượt của ' + players[0].name, 'INFO')],
    });
  },

  resetGame: () => {
    set({
      phase: 'SETUP',
      players: [],
      tiles: BOARD_TILES.map((t) => ({ ...t })),
      currentPlayerIndex: 0,
      winner: null,
      winCondition: null,
      activeCard: null,
      logs: [],
    });
  },

  payJailFine: () => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'ROLL_DICE') return;
    const player = players[currentPlayerIndex];
    if (!player.inJail) return;

    const result = processPayment(currentPlayerIndex, 100, players, tiles, logs);
    const updatedPlayer = result.players[currentPlayerIndex];

    if (result.wentBankrupt) {
      const win = checkWinCondition(result.players, result.tiles);
      set({
        players: result.players,
        tiles: result.tiles,
        logs: result.logs,
        phase: win ? 'GAME_OVER' : 'END_TURN',
        winner: win?.winner ?? null,
        winCondition: win?.condition ?? null,
      });
      return;
    }

    updatedPlayer.inJail = false;
    updatedPlayer.jailTurns = 0;
    result.logs.push(
      createLog(`${updatedPlayer.name} trả $100 để ra tù.`, 'JAIL')
    );

    set({
      players: result.players,
      tiles: result.tiles,
      logs: result.logs,
    });
  },

  rollDice: (debugDice) => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'ROLL_DICE') return;

    const d1 = debugDice ? debugDice[0] : Math.floor(Math.random() * 6) + 1;
    const d2 = debugDice ? debugDice[1] : Math.floor(Math.random() * 6) + 1;
    const isDouble = d1 === d2;
    let steps = d1 + d2;

    const nextPlayers = players.map((p) => ({ ...p }));
    const nextTiles = tiles.map((t) => ({ ...t }));
    const player = nextPlayers[currentPlayerIndex];
    const nextLogs = [...logs];
    const char = CHARACTERS.find((c) => c.id === player.characterId);

    // Kỹ năng 2: 30% tỉ lệ điều khiển xúc xắc tiến hoặc lùi 1 ô
    if (!debugDice && !player.inJail && char?.diceAdjustChance && Math.random() < char.diceAdjustChance) {
      const delta = Math.random() < 0.5 ? 1 : -1;
      steps = Math.max(1, steps + delta);
      nextLogs.push(createLog(`⚡ ${player.name} kích hoạt Thần bài: xúc xắc ${delta > 0 ? '+1' : '-1'} ô!`, 'BUFF'));
    }

    nextLogs.push(
      createLog(
        `🎲 ${player.name} tung được [${d1}] + [${d2}] = ${steps}${isDouble ? ' (ĐỔI!)' : ''}`,
        'INFO'
      )
    );

    // Đang ở tù -> tung cầu may
    if (player.inJail) {
      if (isDouble) {
        player.inJail = false;
        player.jailTurns = 0;
        player.doubleCount = 0; // Tung đôi ra tù KHÔNG được tung thêm lượt
        const oldPos = player.position;
        const newPos = (oldPos + steps) % 32;
        if (newPos < oldPos) {
          const { total, bonus } = getPassGoAmount(player);
          player.money += total;
          nextLogs.push(
            createLog(
              `${player.name} qua Trạm Khởi Hành nhận +$${total}${bonus > 0 ? ` (Buff +$${bonus})` : ''}.`,
              'MONEY'
            )
          );
        }
        player.position = newPos;
        nextLogs.push(createLog(`${player.name} tung đôi ra tù thành công!`, 'JAIL'));
        set({ dice: [d1, d2], players: nextPlayers, logs: nextLogs, phase: 'MOVING' });
      } else {
        player.jailTurns += 1;
        nextLogs.push(
          createLog(`${player.name} không ra đôi, tiếp tục ở tù (lượt ${player.jailTurns}/2).`, 'JAIL')
        );
        set({ dice: [d1, d2], players: nextPlayers, logs: nextLogs, phase: 'END_TURN' });
      }
      return;
    }

    // Ngoài tù
    if (isDouble) {
      player.doubleCount += 1;
      if (player.doubleCount >= 3) {
        player.inJail = true;
        player.jailTurns = 0;
        player.doubleCount = 0;
        player.position = 8;
        nextLogs.push(
          createLog(`🚨 ${player.name} tung đôi 3 lần liên tiếp -> VÀO TÙ!`, 'JAIL')
        );
        set({ dice: [d1, d2], players: nextPlayers, logs: nextLogs, phase: 'END_TURN' });
        return;
      }
    } else {
      player.doubleCount = 0;
    }

    const oldPos = player.position;
    let newPos = (oldPos + steps) % 32;

    // Kiểm tra đi qua ô có Keo dính (Kỹ năng 3) hoặc vượt mặt đối thủ (Kỹ năng 5)
    for (let s = 1; s <= steps; s++) {
      const stepTileId = (oldPos + s) % 32;
      const stepTile = nextTiles[stepTileId];

      // Kỹ năng 5: Trộm 10% tiền khi vượt mặt đối thủ
      if (char?.stealOnPassPercent) {
        for (const opp of nextPlayers) {
          if (opp.id !== player.id && !opp.isBankrupt && opp.position === stepTileId) {
            const stolen = Math.round((opp.money * (char.stealOnPassPercent / 100)) / 10) * 10;
            if (stolen > 0) {
              opp.money -= stolen;
              player.money += stolen;
              nextLogs.push(createLog(`⚡ ${player.name} trộm $${stolen} khi vượt mặt ${opp.name}!`, 'BUFF'));
            }
          }
        }
      }

      // Kỹ năng 3: Dính keo (người đầu tiên dính dừng ngay tại ô đó)
      if (stepTile.stickyOwnerId && stepTile.stickyOwnerId !== player.id) {
        newPos = stepTileId;
        stepTile.stickyOwnerId = null;
        nextLogs.push(createLog(`🕸️ ${player.name} dính keo tại ${stepTile.name} và phải dừng lại!`, 'BUFF'));
        break;
      }
    }

    if (newPos < oldPos) {
      const { total, bonus } = getPassGoAmount(player);
      player.money += total;
      nextLogs.push(
        createLog(
          `${player.name} qua Trạm Khởi Hành nhận +$${total}${bonus > 0 ? ` (Buff +$${bonus})` : ''}.`,
          'MONEY'
        )
      );
    }
    player.position = newPos;

    // Kỹ năng 3: 30% tạo keo dính tại ô vừa dừng
    if (char?.stickyTrapChance && Math.random() < char.stickyTrapChance) {
      nextTiles[newPos].stickyOwnerId = player.id;
      nextLogs.push(createLog(`🕸️ ${player.name} đặt keo dính tại ${nextTiles[newPos].name}!`, 'BUFF'));
    }

    set({ dice: [d1, d2], players: nextPlayers, tiles: nextTiles, logs: nextLogs, phase: 'MOVING' });
  },

  completeMove: () => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'MOVING') return;

    const player = players[currentPlayerIndex];
    const tile = tiles[player.position];
    const nextLogs = [...logs];

    // 1. Vào tù (Ô 24)
    if (tile.type === 'GO_TO_JAIL') {
      const nextPlayers = players.map((p) => ({ ...p }));
      nextPlayers[currentPlayerIndex].position = 8;
      nextPlayers[currentPlayerIndex].inJail = true;
      nextPlayers[currentPlayerIndex].jailTurns = 0;
      nextPlayers[currentPlayerIndex].doubleCount = 0;
      nextLogs.push(createLog(`🚨 ${player.name} vào ô Vào Tù -> Bay tới ô 8!`, 'JAIL'));
      set({ players: nextPlayers, logs: nextLogs, phase: 'END_TURN' });
      return;
    }

    // 2. Sân bay (Ô 16)
    if (tile.type === 'AIRPORT') {
      set({ phase: 'AIRPORT_SELECT' });
      return;
    }

    // 3. Cơ hội / Khí vận
    if (tile.type === 'CHANCE' || tile.type === 'CHEST') {
      const deck = tile.type === 'CHANCE' ? CHANCE_CARDS : CHEST_CARDS;
      const card = deck[Math.floor(Math.random() * deck.length)];
      nextLogs.push(createLog(`🃏 ${player.name} rút thẻ: ${card.title}`, 'INFO'));
      set({ activeCard: card, logs: nextLogs, phase: 'CARD_MODAL' });
      return;
    }

    // 4. Thuế
    if (tile.type === 'TAX' && tile.taxAmount) {
      const result = processPayment(currentPlayerIndex, tile.taxAmount, players, tiles, nextLogs);
      result.logs.push(
        createLog(`💸 ${player.name} đóng ${tile.name}: -$${tile.taxAmount}`, 'MONEY')
      );
      const win = checkWinCondition(result.players, result.tiles);
      set({
        players: result.players,
        tiles: result.tiles,
        logs: result.logs,
        phase: win ? 'GAME_OVER' : 'END_TURN',
        winner: win?.winner ?? null,
        winCondition: win?.condition ?? null,
      });
      return;
    }

    // 5. Đất thường & Khu du lịch
    if (tile.type === 'PROPERTY' || tile.type === 'RESORT') {
      // Ô trống
      if (!tile.ownerId) {
        const cost = calculateBuildCost(tile.price ?? 0, player.characterId);
        if (player.money >= cost) {
          set({ phase: 'BUY_OR_UPGRADE' });
        } else {
          nextLogs.push(createLog(`${player.name} không đủ tiền mua ${tile.name}.`, 'INFO'));
          set({ logs: nextLogs, phase: 'END_TURN' });
        }
        return;
      }

      // Ô của chính mình
      if (tile.ownerId === player.id) {
        if (tile.type === 'PROPERTY' && tile.level === 1) {
          const cost = calculateBuildCost(tile.price ?? 0, player.characterId);
          if (player.money >= cost) {
            set({ phase: 'BUY_OR_UPGRADE' });
            return;
          }
        }
        set({ phase: 'END_TURN' });
        return;
      }

      // Ô của đối thủ -> Trả tiền thuê
      const rent = calculateRent(tile, tiles);
      const owner = players.find((p) => p.id === tile.ownerId);
      const result = processPayment(
        currentPlayerIndex,
        rent,
        players,
        tiles,
        nextLogs,
        tile.ownerId
      );
      result.logs.push(
        createLog(
          `🏠 ${player.name} trả $${rent} tiền thuê ${tile.name} cho ${owner?.name ?? 'đối thủ'}.`,
          'MONEY'
        )
      );

      if (result.wentBankrupt) {
        const win = checkWinCondition(result.players, result.tiles);
        set({
          players: result.players,
          tiles: result.tiles,
          logs: result.logs,
          phase: win ? 'GAME_OVER' : 'END_TURN',
          winner: win?.winner ?? null,
          winCondition: win?.condition ?? null,
        });
        return;
      }

      // Kiểm tra quyền Mua lại (chỉ Đất thường Cấp 1)
      const updatedPlayer = result.players[currentPlayerIndex];
      if (tile.type === 'PROPERTY' && tile.level === 1 && tile.price) {
        const takeoverCost = calculateTakeoverCost(tile.price, updatedPlayer.characterId);
        if (updatedPlayer.money >= takeoverCost) {
          set({
            players: result.players,
            tiles: result.tiles,
            logs: result.logs,
            phase: 'TAKEOVER_PROMPT',
          });
          return;
        }
      }

      set({
        players: result.players,
        tiles: result.tiles,
        logs: result.logs,
        phase: 'END_TURN',
      });
      return;
    }

    // 6. Ô GO hoặc Thăm Tù
    set({ phase: 'END_TURN' });
  },

  buyProperty: () => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'BUY_OR_UPGRADE') return;

    const nextPlayers = players.map((p) => ({ ...p }));
    const nextTiles = tiles.map((t) => ({ ...t }));
    const player = nextPlayers[currentPlayerIndex];
    const tile = nextTiles[player.position];

    if (!tile.price || tile.ownerId) return;
    const cost = calculateBuildCost(tile.price, player.characterId);
    if (player.money < cost) return;

    player.money -= cost;
    tile.ownerId = player.id;
    const char = CHARACTERS.find((c) => c.id === player.characterId);

    // Kỹ năng 4: 20% tỉ lệ tự nâng cấp biểu tượng khi xây nhà thường
    if (tile.type === 'PROPERTY' && char?.autoLandmarkChance && Math.random() < char.autoLandmarkChance) {
      tile.level = 2;
    } else {
      tile.level = 1;
    }

    const nextLogs = [
      ...logs,
      createLog(`🏗️ ${player.name} đã mua ${tile.name} với giá $${cost}${tile.level === 2 ? ' (Tự nâng Biểu tượng!)' : ''}.`, 'BUILD'),
    ];

    // Kỹ năng 1: 30% quay về ô xuất phát khi xây nhà
    if (char?.returnToGoOnBuildChance && Math.random() < char.returnToGoOnBuildChance) {
      player.position = 0;
      player.money += 300;
      nextLogs.push(createLog(`⚡ ${player.name} kích hoạt Kỹ sư: quay về ô Xuất phát (+$300)!`, 'BUFF'));
    }

    const win = checkWinCondition(nextPlayers, nextTiles);
    set({
      players: nextPlayers,
      tiles: nextTiles,
      logs: nextLogs,
      phase: win ? 'GAME_OVER' : 'END_TURN',
      winner: win?.winner ?? null,
      winCondition: win?.condition ?? null,
    });
  },

  upgradeProperty: () => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'BUY_OR_UPGRADE') return;

    const nextPlayers = players.map((p) => ({ ...p }));
    const nextTiles = tiles.map((t) => ({ ...t }));
    const player = nextPlayers[currentPlayerIndex];
    const tile = nextTiles[player.position];

    if (tile.type !== 'PROPERTY' || tile.ownerId !== player.id || tile.level !== 1 || !tile.price) {
      return;
    }
    const cost = calculateBuildCost(tile.price, player.characterId);
    if (player.money < cost) return;

    player.money -= cost;
    tile.level = 2;

    const nextLogs = [
      ...logs,
      createLog(`🏛️ ${player.name} nâng cấp ${tile.name} lên Biểu tượng ($${cost}).`, 'BUILD'),
    ];

    const win = checkWinCondition(nextPlayers, nextTiles);
    set({
      players: nextPlayers,
      tiles: nextTiles,
      logs: nextLogs,
      phase: win ? 'GAME_OVER' : 'END_TURN',
      winner: win?.winner ?? null,
      winCondition: win?.condition ?? null,
    });
  },

  takeoverProperty: () => {
    const { phase, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'TAKEOVER_PROMPT') return;

    const nextPlayers = players.map((p) => ({ ...p }));
    const nextTiles = tiles.map((t) => ({ ...t }));
    const player = nextPlayers[currentPlayerIndex];
    const tile = nextTiles[player.position];

    if (tile.type !== 'PROPERTY' || tile.level !== 1 || !tile.price || !tile.ownerId) return;
    const cost = calculateTakeoverCost(tile.price, player.characterId);
    if (player.money < cost) return;

    const oldOwner = nextPlayers.find((p) => p.id === tile.ownerId);
    player.money -= cost;
    if (oldOwner) oldOwner.money += cost;

    tile.ownerId = player.id;
    tile.level = 2; // Mua lại tự động nâng thẳng lên Cấp 2

    const nextLogs = [
      ...logs,
      createLog(
        `⚡ ${player.name} MUA LẠI ${tile.name} của ${oldOwner?.name ?? 'đối thủ'} với giá $${cost}!`,
        'BUILD'
      ),
    ];

    const win = checkWinCondition(nextPlayers, nextTiles);
    set({
      players: nextPlayers,
      tiles: nextTiles,
      logs: nextLogs,
      phase: win ? 'GAME_OVER' : 'END_TURN',
      winner: win?.winner ?? null,
      winCondition: win?.condition ?? null,
    });
  },

  flyToTile: (targetTileId) => {
    const { phase, players, currentPlayerIndex, logs } = get();
    if (phase !== 'AIRPORT_SELECT') return;

    const nextPlayers = players.map((p) => ({ ...p }));
    const player = nextPlayers[currentPlayerIndex];
    if (player.money < 50) return;

    player.money -= 50;
    const oldPos = player.position;
    player.position = targetTileId;

    const nextLogs = [
      ...logs,
      createLog(`✈️ ${player.name} trả $50 bay từ Sân bay tới ${BOARD_TILES[targetTileId].name}.`, 'INFO'),
    ];

    if (targetTileId < oldPos) {
      const { total, bonus } = getPassGoAmount(player);
      player.money += total;
      nextLogs.push(
        createLog(
          `${player.name} bay qua Trạm Khởi Hành nhận +$${total}${bonus > 0 ? ` (Buff +$${bonus})` : ''}.`,
          'MONEY'
        )
      );
    }

    set({ players: nextPlayers, logs: nextLogs, phase: 'MOVING' });
  },

  resolveCard: () => {
    const { phase, activeCard, players, tiles, currentPlayerIndex, logs } = get();
    if (phase !== 'CARD_MODAL' || !activeCard) return;

    const nextPlayers = players.map((p) => ({ ...p }));
    const player = nextPlayers[currentPlayerIndex];
    const nextLogs = [...logs];

    switch (activeCard.effectType) {
      case 'MONEY': {
        const amount = activeCard.payload.amount ?? 0;
        if (amount >= 0) {
          player.money += amount;
          set({ players: nextPlayers, activeCard: null, phase: 'END_TURN' });
        } else {
          const result = processPayment(
            currentPlayerIndex,
            Math.abs(amount),
            nextPlayers,
            tiles,
            nextLogs
          );
          const win = checkWinCondition(result.players, result.tiles);
          set({
            players: result.players,
            tiles: result.tiles,
            logs: result.logs,
            activeCard: null,
            phase: win ? 'GAME_OVER' : 'END_TURN',
            winner: win?.winner ?? null,
            winCondition: win?.condition ?? null,
          });
        }
        return;
      }

      case 'GO_TO_JAIL': {
        player.position = 8;
        player.inJail = true;
        player.jailTurns = 0;
        player.doubleCount = 0;
        set({ players: nextPlayers, activeCard: null, phase: 'END_TURN' });
        return;
      }

      case 'MOVE_TO': {
        const targetId = activeCard.payload.tileId ?? 0;
        const oldPos = player.position;
        player.position = targetId;
        if (activeCard.payload.collectGo && (targetId < oldPos || targetId === 0)) {
          const { total } = getPassGoAmount(player);
          player.money += total;
          nextLogs.push(createLog(`${player.name} nhận +$${total} qua Trạm Khởi Hành.`, 'MONEY'));
        }
        set({ players: nextPlayers, logs: nextLogs, activeCard: null, phase: 'MOVING' });
        return;
      }

      case 'MOVE_RELATIVE': {
        const steps = activeCard.payload.steps ?? 0;
        player.position = (player.position + steps + 32) % 32;
        set({ players: nextPlayers, activeCard: null, phase: 'MOVING' });
        return;
      }

      case 'REPAIR': {
        const perProp = activeCard.payload.perProperty ?? 50;
        const ownedCount = tiles.filter((t) => t.ownerId === player.id).length;
        const totalCost = ownedCount * perProp;
        const result = processPayment(currentPlayerIndex, totalCost, nextPlayers, tiles, nextLogs);
        result.logs.push(
          createLog(`🔧 ${player.name} trả $${totalCost} phí sửa chữa (${ownedCount} ô).`, 'MONEY')
        );
        const win = checkWinCondition(result.players, result.tiles);
        set({
          players: result.players,
          tiles: result.tiles,
          logs: result.logs,
          activeCard: null,
          phase: win ? 'GAME_OVER' : 'END_TURN',
          winner: win?.winner ?? null,
          winCondition: win?.condition ?? null,
        });
        return;
      }

      case 'COLLECT_FROM_PLAYERS': {
        const gift = activeCard.payload.amount ?? 50;
        let collected = 0;
        for (let i = 0; i < nextPlayers.length; i++) {
          if (i !== currentPlayerIndex && !nextPlayers[i].isBankrupt) {
            const paid = Math.min(nextPlayers[i].money, gift);
            nextPlayers[i].money -= paid;
            collected += paid;
          }
        }
        player.money += collected;
        nextLogs.push(createLog(`🎂 ${player.name} nhận tổng cộng +$${collected} mừng sinh nhật!`, 'MONEY'));
        set({ players: nextPlayers, logs: nextLogs, activeCard: null, phase: 'END_TURN' });
        return;
      }
    }
  },

  skipAction: () => {
    const { phase } = get();
    if (
      phase === 'BUY_OR_UPGRADE' ||
      phase === 'TAKEOVER_PROMPT' ||
      phase === 'AIRPORT_SELECT'
    ) {
      set({ phase: 'END_TURN' });
    }
  },

  nextTurn: () => {
    const { phase, players, currentPlayerIndex, logs } = get();
    if (phase !== 'END_TURN') return;

    const currentPlayer = players[currentPlayerIndex];
    if (!currentPlayer.isBankrupt && !currentPlayer.inJail && currentPlayer.doubleCount > 0) {
      set({
        phase: 'ROLL_DICE',
        logs: [...logs, createLog(`🎲 ${currentPlayer.name} được tung thêm lượt do đổ Đôi!`, 'INFO')],
      });
      return;
    }

    let nextIdx = (currentPlayerIndex + 1) % players.length;
    while (players[nextIdx].isBankrupt) {
      nextIdx = (nextIdx + 1) % players.length;
    }

    set({
      currentPlayerIndex: nextIdx,
      phase: 'ROLL_DICE',
      logs: [...logs, createLog(`👉 Lượt tiếp theo: ${players[nextIdx].name}`, 'INFO')],
    });
  },
}));
