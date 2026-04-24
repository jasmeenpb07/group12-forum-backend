import { Response, NextFunction } from "express";

export const adminMiddleware = (req: any, res: any, next: any) => {
  console.log("ROLE:", req.user.role);

  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admin only access" });
  }

  next();
};
