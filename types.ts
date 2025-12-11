
export enum Sender {
  User = 'user',
  Bot = 'bot',
  Agent = 'agent'
}

export type ComplexityLevel = 'Simple' | 'Complex' | 'Sensitive';

export interface AnalysisData {
  intent: string;
  complexity: ComplexityLevel;
  sentiment: string;
  requiresEscalation: boolean;
  reasoning: string;
}

export interface Attachment {
  type: 'image' | 'video' | 'audio';
  url: string;
  name: string;
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
  analysis?: AnalysisData;
  uiComponent?: 'catalog' | 'offer_list';
  attachments?: Attachment[];
}

export interface ChatState {
  messages: Message[];
  isEscalated: boolean;
  isTyping: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export type ChatMode = 
  | 'normal' 
  | 'awaiting_consult_type' 
  | 'awaiting_claim_details' 
  | 'awaiting_suggestion_content'
  | 'awaiting_product_selection';

export interface TicketMessage {
  id: string;
  sender: 'client' | 'agent';
  text: string;
  timestamp: Date;
  attachments?: Attachment[];
}

export interface Ticket {
  id: string;
  clientId: string;
  clientEmail: string;
  title: string;
  status: 'open' | 'resolved';
  messages: TicketMessage[];
  createdAt: Date;
  rating?: number;
}
