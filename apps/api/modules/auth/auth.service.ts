export class AuthService {
  async login(_input: { email: string; password: string }) {
    return "mock-jwt-token";
  }
}
