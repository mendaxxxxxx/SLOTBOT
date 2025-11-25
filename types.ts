export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Testimonial {
  name: string;
  profit: string;
  quote: string;
  role: string;
}

export enum ChatState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type ViewState = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'payment' 
  | 'forgot-password'
  | 'features'
  | 'casinos'
  | 'pricing'
  | 'api'
  | 'terms'
  | 'privacy'
  | 'responsible-gambling';