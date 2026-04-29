import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const authService = new AuthService();

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        message: "Email dan password wajib diisi",
      });
    }

    const result = await authService.login(email, password);

    return res.json({
      message: "Login berhasil",
      ...result,
    });
  } catch (error: any) {
    if (error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    if (error.message === "INVALID_PASSWORD") {
      return res.status(401).json({
        message: "Password salah",
      });
    }

    return res.status(500).json({
      message: "Server error",
    });
  }
};