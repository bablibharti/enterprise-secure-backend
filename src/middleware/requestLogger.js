import expressWinston from "express-winston";
import logger from "../utils/logger.js";

export const requestLogger = expressWinston.logger({
  winstonInstance: logger,
  meta: true,
  msg: "HTTP {{req.method}} {{req.url}}",
  colorize: false
});
