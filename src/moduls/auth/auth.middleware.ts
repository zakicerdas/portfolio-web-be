import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../../utils/jwt";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

export const protectedRoute = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token tidak valid" });
  }

  try {
    const decoded = verifyToken(token);

    req.user = {
      userId: decoded.userId,
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalid / expired" });
  }
};