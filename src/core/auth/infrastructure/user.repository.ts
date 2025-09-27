import type { UserRepository } from '../domain/repositories';
import type { User } from '../domain/types';
import { LocalStorageService, STORAGE_KEYS } from '../../shared/localStorage.service';

export class LocalStorageUserRepository implements UserRepository {
  getUser(): User | null {
    const authData = LocalStorageService.getItem<{ user: User }>(STORAGE_KEYS.AUTH_DATA);
    return authData?.user || null;
  }

  setUser(user: User): void {
    const existingData = LocalStorageService.getItem<any>(STORAGE_KEYS.AUTH_DATA) || {};
    LocalStorageService.setItem(STORAGE_KEYS.AUTH_DATA, {
      ...existingData,
      user,
    });
  }

  removeUser(): void {
    const existingData = LocalStorageService.getItem<any>(STORAGE_KEYS.AUTH_DATA);
    if (existingData) {
      delete existingData.user;
      if (Object.keys(existingData).length === 0) {
        LocalStorageService.removeItem(STORAGE_KEYS.AUTH_DATA);
      } else {
        LocalStorageService.setItem(STORAGE_KEYS.AUTH_DATA, existingData);
      }
    }
  }
}