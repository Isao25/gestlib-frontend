import type { LoginCredentials } from '../domain/types';
import type { AuthRepository, TokenRepository, UserRepository } from '../domain/repositories';

export class LoginUseCase {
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

  async execute(credentials: LoginCredentials) {
    try {
      const response = await this.authRepository.login(credentials);
      
      // Guardar token y usuario en localStorage
      this.tokenRepository.setToken(response.token);
      this.userRepository.setUser(response.user);
      
      return {
        success: true,
        data: response,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }
}