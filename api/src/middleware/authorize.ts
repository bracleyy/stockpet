import type { Request, Response, NextFunction } from "express";

export function authorize(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as Request & { user?: { id: string; role: string } }).user;

    if (!user || roles.includes(user.role) === false) {
      return res.status(403).json({
        error: { code: "FORBIDDEN", message: "Insufficient permissions", details: null },
      });
    }

    next();
  };
}