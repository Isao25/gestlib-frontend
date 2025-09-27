import type { AuthRepository, TokenRepository, UserRepository } from '../domain/repositories';

export class LogoutUseCase {
  private authRepository: AuthRepository;
  private tokenRepository: TokenRepository;
  private userRepository: UserRepository;

  constructor(
    authRepository: AuthRepository,
    tokenRepository: TokenRepository,
    userRepository: UserRepository
  ) {
    this.authRepository = authRepository;
    this.tokenRepository = tokenRepository;
    this.userRepository = userRepository;
  }

  async execute() {
    try {
      // Llamar al servidor para invalidar el token
      await this.authRepository.logout();
      
      // Limpiar datos locales
      this.tokenRepository.removeToken();
      this.userRepository.removeUser();
      
      return {
        success: true,
      };
    } catch (error) {
      // Aunque falle el servidor, limpiamos datos locales
      this.tokenRepository.removeToken();
      this.userRepository.removeUser();
      
      return {
        success: true,
        warning: 'Sesión cerrada localmente',
      };
    }
  }
}