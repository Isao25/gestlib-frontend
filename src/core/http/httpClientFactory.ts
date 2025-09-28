import { AxiosHttpClient } from './httpClient';
import { LocalStorageTokenProvider } from './tokenProvider';
import type { HttpClient, HttpClientConfig } from './types';

export class HttpClientFactory {
  private static authenticatedClient: HttpClient | null = null;
  private static publicClient: HttpClient | null = null;

  /**
   * Crea o retorna una instancia singleton del cliente HTTP autenticado
   */
  static getAuthenticatedClient(config?: HttpClientConfig): HttpClient {
    if (!this.authenticatedClient) {
      const tokenProvider = new LocalStorageTokenProvider();
      this.authenticatedClient = new AxiosHttpClient(config, tokenProvider);
    }
    return this.authenticatedClient;
  }

  /**
   * Crea o retorna una instancia singleton del cliente HTTP público (sin autenticación)
   */
  static getPublicClient(config?: HttpClientConfig): HttpClient {
    if (!this.publicClient) {
      this.publicClient = new AxiosHttpClient(config);
    }
    return this.publicClient;
  }

  /**
   * Crea una nueva instancia del cliente HTTP (no singleton)
   */
  static createClient(config?: HttpClientConfig, withAuth: boolean = false): HttpClient {
    const tokenProvider = withAuth ? new LocalStorageTokenProvider() : undefined;
    return new AxiosHttpClient(config, tokenProvider);
  }

  /**
   * Limpia las instancias singleton (útil para testing o logout)
   */
  static clearInstances(): void {
    this.authenticatedClient = null;
    this.publicClient = null;
  }
}

// Exports de conveniencia
export const authHttpClient = HttpClientFactory.getAuthenticatedClient();
export const publicHttpClient = HttpClientFactory.getPublicClient();