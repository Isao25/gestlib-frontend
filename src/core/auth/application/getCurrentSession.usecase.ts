import type { TokenRepository, UserRepository } from '../domain/repositories';

export class GetCurrentSessionUseCase {
  private tokenRepository: TokenRepository;
  private userRepository: UserRepository;

  constructor(
    tokenRepository: TokenRepository,
    userRepository: UserRepository
  ) {
    this.tokenRepository = tokenRepository;
    this.userRepository = userRepository;
  }

  execute() {
    const token = this.tokenRepository.getToken();
    const user = this.userRepository.getUser();
    
    return {
      user,
      token,
      isAuthenticated: !!(token && user),
    };
  }
}