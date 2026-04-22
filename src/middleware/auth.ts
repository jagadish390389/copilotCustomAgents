import { NextFunction, Request, Response } from "express";
import { ApiError } from "../errors/apiError";

export type UserRole = "admin" | "member";

function getRole(req: Request): UserRole {
  const role = req.header("x-user-role");
  if (role === "admin" || role === "member") {
    return role;
  }

  throw new ApiError(403, "FORBIDDEN", "Invalid or missing role", {
    acceptedRoles: ["admin", "member"],
  });
}

export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const role = getRole(req);
    if (!allowedRoles.includes(role)) {
      next(
        new ApiError(403, "FORBIDDEN", "You do not have permission for this action")
      );
      return;
    }
    next();
  };
}
