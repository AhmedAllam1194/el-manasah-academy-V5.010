
export enum Language {
  AR = 'ar',
  EN = 'en'
}

export type ServiceType = 'LAW' | 'ACCOUNTING' | 'ACADEMY';

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  name: string;
  role: 'STUDENT' | 'ADMIN' | 'PRO';
  idNumber: string;
}

export interface LibraryItem {
  id: string;
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  content: { ar: string; en: string };
  date: string;
  category: 'Legislation' | 'Investment' | 'Corporate' | 'Labor' | 'Criminal' | 'Template';
  country: 'EG' | 'KW' | 'GLOBAL';
  image: string;
  author: { ar: string; en: string };
}

export interface Course {
  id: string;
  title: { ar: string; en: string };
  instructor: { ar: string; en: string };
  description: { ar: string; en: string };
  duration: string;
  image: string;
  category: 'EG' | 'KW' | 'INTL';
  price: { amount: number; currency: { ar: string; en: string } };
  hasDirectTraining: boolean;
  questions?: any[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  category: string;
  image: string;
}

export interface ConsultationSession {
  id: string;
  type: 'video' | 'audio' | 'chat';
  expert: string;
  status: 'pending' | 'active' | 'completed';
}
