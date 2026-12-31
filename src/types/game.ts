export type GamePhase =
  | 'SETUP'
  | 'ROLL_DICE'
  | 'MOVING'
  | 'TILE_ACTION'
  | 'BUY_OR_UPGRADE'
  | 'TAKEOVER_PROMPT'
  | 'AIRPORT_SELECT'
  | 'CARD_MODAL'
  | 'CHECK_WIN'
  | 'END_TURN'
  | 'GAME_OVER';

export type BoardSide = 'BOTTOM' | 'LEFT' | 'TOP' | 'RIGHT';

export type TileType =
  | 'GO'
  | 'PROPERTY'
  | 'RESORT'
  | 'CHANCE'
  | 'CHEST'
  | 'TAX'
  | 'JAIL'
  | 'AIRPORT'
  | 'GO_TO_JAIL';

export type ColorGroup =
  | 'brown'
  | 'lightblue'
  | 'pink'
  | 'orange'
  | 'red'
  | 'yellow'
  | 'green'
  | 'darkblue';

export type WinCondition =
  | 'ALL_RESORTS'
  | 'FULL_LINE'
  | 'FOUR_COLOR_SETS'
  | 'LAST_STANDING';

export interface Tile {
  id: number; // 0 -> 31
  name: string;
  type: TileType;
  side: BoardSide;
  row: number; // 1 -> 9
  col: number; // 1 -> 9
  colorGroup?: ColorGroup;
  price?: number;
  taxAmount?: number;
  ownerId: string | null;
  level: 0 | 1 | 2;
  stickyOwnerId?: string | null;
}

export interface CharacterBuff {
  id: string;
  name: string;
  description: string;
  onPassGoBonus?: number;
  buildDiscountPercent?: number;
  doubleChanceBonus?: number;
  returnToGoOnBuildChance?: number;
  diceAdjustChance?: number;
  stickyTrapChance?: number;
  autoLandmarkChance?: number;
  stealOnPassPercent?: number;
}

export interface Player {
  id: string;
  name: string;
  color: string;
  avatar: string;
  isBot: boolean;
  characterId: string;
  money: number;
  position: number;
  inJail: boolean;
  jailTurns: number;
  doubleCount: number;
  isBankrupt: boolean;
}

export type CardEffectType =
  | 'MONEY'
  | 'MOVE_TO'
  | 'MOVE_RELATIVE'
  | 'GO_TO_JAIL'
  | 'REPAIR'
  | 'COLLECT_FROM_PLAYERS';

export interface Card {
  id: string;
  deck: 'CHANCE' | 'CHEST';
  title: string;
  description: string;
  effectType: CardEffectType;
  payload: {
    amount?: number;
    tileId?: number;
    collectGo?: boolean;
    steps?: number;
    perProperty?: number;
  };
}

export interface GameEvent {
  id: string;
  timestamp: number;
  message: string;
  type: 'INFO' | 'MONEY' | 'BUILD' | 'JAIL' | 'BUFF' | 'WIN';
}

export interface AnimationItem {
  id: string;
  type: 'DICE' | 'STEP' | 'FLY' | 'FLOATING_TEXT' | 'CARD_FLIP' | 'SHAKE' | 'BUFF_TOAST';
  durationMs: number;
  payload?: Record<string, unknown>;
}
