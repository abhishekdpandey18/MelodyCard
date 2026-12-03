export type LayoutStyle =
  | 'classic' | 'horizontal' | 'square' | 'mini' | 'sidebar'
  | 'floating' | 'retro' | 'modern' | 'neon' | 'glass'
  | 'skeuo' | 'manga' | 'vinyl' | 'cd-case' | 'cd'
  | 'cassette' | 'playing-card' | 'text-card' | 'straw-hat'
  | 'notification' | 'chat-card';

export type ExportResolution = 'reels' | 'square' | 'youtube';
export type CardSuit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type AceStyle = 'crest' | 'album-medallion' | 'geometric' | 'vintage-rose' | 'minimal-crest' | 'none';
export type ChatMessageType = 'text' | 'voice' | 'photo' | 'video' | 'location' | 'contact' | 'sticker';

export interface ChatParticipant {
  id: string;
  name: string;
  role: 'outgoing' | 'incoming';
  color: string;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  type: ChatMessageType;
  text: string;
  time: string;
  status: 'read' | 'delivered' | 'sent' | 'sending';
  reactions: string[];
  edited: boolean;
  forwarded: boolean;
  deleted: boolean;
  duration?: string;
  mediaUrl?: string;
}

export interface StudioConfig {
  layoutStyle: LayoutStyle;
  exportResolution: ExportResolution;
  greenScreenMode: boolean;
  mouseReaction: boolean;
  cameraRotateX: number;
  cameraRotateY: number;
  cameraRotateZ: number;
  cameraPerspective: number;
  cameraZoom: number;
  bgType: 'solid' | 'gradient' | 'glass' | 'image' | 'mesh' | 'green' | 'skeuo';
  bgColor: string;
  bgGradient: string;
  bgTexture: 'none' | 'noise' | 'grain' | 'paper';
  textColor: string;
  progressColor: string;
  bgBlur: number;
  songTitle: string;
  artistName: string;
  coverImage: string;
  fontFamily: string;
  isPlaying: boolean;
  currentSeconds: number;
  totalSeconds: number;
  cardSuit: CardSuit;
  cardRank: string;
  cardAutoSuitColor: boolean;
  cardInkColor: string;
  cardAceStyle: AceStyle;
  cardFlipped: boolean;
  cardBackColor: string;
  cardBackPattern: 'none' | 'diamonds' | 'circles' | 'stars';
  strawHatZoom: number;
  strawHatOutlineWeight: number;
  strawHatBrimSize: number;
  strawHatCrownHeight: number;
  strawHatRibbonColor: string;
  strawHatAutoSpin: boolean;
  strawHatSpinSpeed: number;
  strawHatStitchMarks: boolean;
  strawHatBgMode: 'green' | 'dark' | 'sky' | 'transparent';
  notifAppId: string;
  notifAppName: string;
  notifIconBg: string;
  notifSender: string;
  notifMessage: string;
  notifTime: string;
  notifShowAvatar: boolean;
  notifAvatarUrl: string;
  notifTheme: 'ios-dark' | 'ios-light' | 'android-dark';
  notifWidth: number;
  notifRadius: number;
  notifBlur: number;
  notifBgMode: 'green' | 'dark' | 'sky' | 'transparent';
  notifAnim: 'pop' | 'slide' | 'bounce' | 'fade';
  chatBgColor: string;
  chatBgType: 'solid' | 'wallpaper' | 'gradient' | 'glass' | 'doodle' | 'transparent';
  chatWallpaper: string;
  chatWidth: number;
  chatRadius: number;
  chatShowStatusBar: boolean;
  chatShowHeader: boolean;
  chatShowInputBar: boolean;
  chatHeaderTitle: string;
  chatHeaderSubtitle: string;
  chatGroupMode: boolean;
  chatIncomingBg: string;
  chatIncomingText: string;
  chatOutgoingBg: string;
  chatOutgoingText: string;
  chatBubbleRadius: number;
  chatBubbleTail: boolean;
  chatVisibleCount: number;
  chatAutoPlay: boolean;
  chatPlaySpeed: number;
  chatShowTyping: boolean;
  chatParticipants: ChatParticipant[];
  chatMessages: ChatMessage[];
}

export interface StudioPreset {
  id: string;
  name: string;
  tag: string;
  accent: string;
  patch: Partial<StudioConfig>;
}
