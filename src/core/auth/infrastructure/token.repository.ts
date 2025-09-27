import type { TokenRepository } from '../domain/repositories';
import { LocalStorageService, STORAGE_KEYS } from '../../shared/localStorage.service';

export class LocalStorageTokenRepository implements TokenRepository {
  getToken(): string | null {
    const authData = LocalStorageService.getItem<{ token: string }>(STORAGE_KEYS.AUTH_DATA);
    return authData?.token || null;
  }

  setToken(token: string): void {
    const existingData = LocalStorageService.getItem<any>(STORAGE_KEYS.AUTH_DATA) || {};
    LocalStorageService.setItem(STORAGE_KEYS.AUTH_DATA, {
      ...existingData,
      token,
    });
  }

  removeToken(): void {
    const existingData = LocalStorageService.getItem<any>(STORAGE_KEYS.AUTH_DATA);
    if (existingData) {
      delete existingData.token;
      if (Object.keys(existingData).length === 0) {
        LocalStorageService.removeItem(STORAGE_KEYS.AUTH_DATA);
      } else {
        LocalStorageService.setItem(STORAGE_KEYS.AUTH_DATA, existingData);
      }
    }
  }
}