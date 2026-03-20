import { createLogger, format, transports } from "winston";

const logFormat = format.printf(({ level, message, timestamp }) => {
  return `${timestamp} ${level}: ${message}`;
});

const logger = createLogger({
  format: format.combine(format.timestamp(), logFormat),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "/usr/src/app/logs/utility.log" }),
  ],
});

export default logger;
