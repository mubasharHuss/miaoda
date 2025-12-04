export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: number;
}

export type TemplateCategory = 
  | 'education'
  | 'government'
  | 'hr'
  | 'legal'
  | 'banking'
  | 'certificates'
  | 'personal';

export interface Template {
  id: string;
  title: string;
  titleUrdu: string;
  category: TemplateCategory;
  description: string;
  descriptionUrdu: string;
  content: string;
  contentUrdu: string;
  keywords: string[];
  keywordsUrdu: string[];
  isStampRequired: boolean;
  stampValue?: string;
}

export interface VaultDocument {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  isEncrypted: boolean;
}

export interface AppSettings {
  language: 'en' | 'ur';
  theme: 'light' | 'dark';
  fontSize: 'small' | 'medium' | 'large';
  isPinEnabled: boolean;
  pinHash?: string;
}

export interface EditorDocument {
  id: string;
  title: string;
  content: string;
  language: 'en' | 'ur';
  createdAt: number;
  updatedAt: number;
}
