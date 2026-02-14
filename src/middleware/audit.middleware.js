import AuditLog from "../models/AuditLog.js";

export const audit = (action) => {
  return async (req, res, next) => {
    await AuditLog.create({
      userId: req.user?.id,
      action,
      ip: req.ip,
      userAgent: req.headers["user-agent"]
    });
    next();
  };
};
