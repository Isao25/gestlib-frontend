import type { AuthTokenProvider } from './types';

export class LocalStorageTokenProvider implements AuthTokenProvider {
  private readonly storageKey: string;

  constructor(storageKey: string = 'gestlib-key') {
    this.storageKey = storageKey;
  }

  getToken(): string | null {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) return null;

      const authData = JSON.parse(stored);
      return authData.token || null;
    } catch (error) {
      console.error('Error parsing auth token:', error);
      return null;
    }
  }

  removeToken(): void {
    localStorage.removeItem(this.storageKey);
  }
}