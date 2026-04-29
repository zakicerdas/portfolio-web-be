import { AuthRepository } from "./auth.repository";
import { comparePassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";

export class AuthService {
  private authRepo: AuthRepository;

  constructor() {
    this.authRepo = new AuthRepository();
  }

  async login(email: string, password: string) {
    const user = await this.authRepo.findUserByEmail(email);

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    const isValid = await comparePassword(password, user.password);

    if (!isValid) {
      throw new Error("INVALID_PASSWORD");
    }

    const token = generateToken(user.id);

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }
}