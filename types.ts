
export type Role = 'STAR' | 'GUEST';

export interface DanmakuMessage {
  id: string;
  text: string;
  color: string;
  y: number; // Vertical position percentage
  speed: number;
}

export type GiftType = 'HEART' | 'GIFT' | 'FIREWORK' | 'CHAMPAGNE';

export interface GiftEvent {
  id: string;
  type: GiftType;
  sender: string;
}

export interface AppState {
  role: Role;
  isCandleLit: boolean;
  messages: DanmakuMessage[];
  giftEvents: GiftEvent[];
  wishMade: boolean;
}
