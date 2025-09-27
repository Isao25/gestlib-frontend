import type { AuthRepository, TokenRepository, UserRepository } from '../domain/repositories';
import { ApiAuthRepository } from './auth.repository';
import { LocalStorageTokenRepository } from './token.repository';
import { LocalStorageUserRepository } from './user.repository';

export class AuthRepositoryFactory {
  private static authRepository: AuthRepository | null = null;
  private static tokenRepository: TokenRepository | null = null;
  private static userRepository: UserRepository | null = null;

  static createAuthRepository(): AuthRepository {
    if (!this.authRepository) {
      this.authRepository = new ApiAuthRepository();
    }
    return this.authRepository;
  }

  static createTokenRepository(): TokenRepository {
    if (!this.tokenRepository) {
      this.tokenRepository = new LocalStorageTokenRepository();
    }
    return this.tokenRepository;
  }

  static createUserRepository(): UserRepository {
    if (!this.userRepository) {
      this.userRepository = new LocalStorageUserRepository();
    }
    return this.userRepository;
  }

  // Método para limpiar las instancias (útil para testing)
  static reset(): void {
    this.authRepository = null;
    this.tokenRepository = null;
    this.userRepository = null;
  }
}