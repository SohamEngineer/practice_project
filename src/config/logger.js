import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),

  transports: [
    // Save errors separately
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),

    // Save all logs
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

// Show logs in console during development
if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
      ),
    }),
  );
}

export default logger;
