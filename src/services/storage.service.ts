import type { VaultDocument, AppSettings, EditorDocument, User } from '@/types';

const STORAGE_KEYS = {
  VAULT_DOCUMENTS: 'stampform_vault_documents',
  SETTINGS: 'stampform_settings',
  CURRENT_DOCUMENT: 'stampform_current_document',
  VAULT_PIN: 'stampform_vault_pin',
  USERS: 'stampform_users',
  CURRENT_USER: 'stampform_current_user',
} as const;

export const storageService = {
  getVaultDocuments(): VaultDocument[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.VAULT_DOCUMENTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading vault documents:', error);
      return [];
    }
  },

  saveVaultDocuments(documents: VaultDocument[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.VAULT_DOCUMENTS, JSON.stringify(documents));
    } catch (error) {
      console.error('Error saving vault documents:', error);
      throw new Error('Failed to save documents');
    }
  },

  addVaultDocument(document: VaultDocument): void {
    const documents = this.getVaultDocuments();
    documents.push(document);
    this.saveVaultDocuments(documents);
  },

  updateVaultDocument(id: string, updates: Partial<VaultDocument>): void {
    const documents = this.getVaultDocuments();
    const index = documents.findIndex(doc => doc.id === id);
    if (index !== -1) {
      documents[index] = { ...documents[index], ...updates, updatedAt: Date.now() };
      this.saveVaultDocuments(documents);
    }
  },

  deleteVaultDocument(id: string): void {
    const documents = this.getVaultDocuments();
    const filtered = documents.filter(doc => doc.id !== id);
    this.saveVaultDocuments(filtered);
  },

  getSettings(): AppSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : {
        language: 'en',
        theme: 'light',
        fontSize: 'medium',
        isPinEnabled: false,
      };
    } catch (error) {
      console.error('Error reading settings:', error);
      return {
        language: 'en',
        theme: 'light',
        fontSize: 'medium',
        isPinEnabled: false,
      };
    }
  },

  saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
      throw new Error('Failed to save settings');
    }
  },

  getCurrentDocument(): EditorDocument | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_DOCUMENT);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading current document:', error);
      return null;
    }
  },

  saveCurrentDocument(document: EditorDocument | null): void {
    try {
      if (document) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_DOCUMENT, JSON.stringify(document));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_DOCUMENT);
      }
    } catch (error) {
      console.error('Error saving current document:', error);
      throw new Error('Failed to save document');
    }
  },

  getVaultPin(): string | null {
    return localStorage.getItem(STORAGE_KEYS.VAULT_PIN);
  },

  saveVaultPin(pinHash: string): void {
    localStorage.setItem(STORAGE_KEYS.VAULT_PIN, pinHash);
  },

  clearVaultPin(): void {
    localStorage.removeItem(STORAGE_KEYS.VAULT_PIN);
  },

  getUsers(): User[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  },

  addUser(user: User): void {
    try {
      const users = this.getUsers();
      users.push(user);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      console.error('Error adding user:', error);
      throw new Error('Failed to add user');
    }
  },

  getCurrentUser(): User | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  },

  setCurrentUser(user: User | null): void {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    } catch (error) {
      console.error('Error setting current user:', error);
      throw new Error('Failed to set current user');
    }
  },

  exportData(): string {
    const data = {
      vaultDocuments: this.getVaultDocuments(),
      settings: this.getSettings(),
      exportDate: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  },

  importData(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      if (data.vaultDocuments) {
        this.saveVaultDocuments(data.vaultDocuments);
      }
      if (data.settings) {
        this.saveSettings(data.settings);
      }
    } catch (error) {
      console.error('Error importing data:', error);
      throw new Error('Invalid backup file');
    }
  },
};
