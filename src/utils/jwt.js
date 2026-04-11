import jwt from "jsonwebtoken";
import logger from "../config/logger.js";

const JWT_SECRET = process.env.JWT_SECRET;

const JWT_EXPIRES_IN = "1d";

if (!JWT_SECRET) {

  throw new Error(
    "JWT_SECRET is not defined in environment variables"
  );

}

export const jwtToken = {

  sign: (
    payload,
    expiresIn = JWT_EXPIRES_IN
  ) => {

    try {

      return jwt.sign(
        payload,
        JWT_SECRET,
        {
          expiresIn,
        }
      );

    } catch (error) {

      logger.error(
        "Failed to sign token",
        {
          message: error.message,
          stack: error.stack,
        }
      );

      throw new Error(
        "Failed to sign token"
      );

    }

  },

  verify: (token) => {

    try {

      return jwt.verify(
        token,
        JWT_SECRET
      );

    } catch (error) {

      logger.error(
        "Failed to verify token",
        {
          message: error.message,
          stack: error.stack,
        }
      );

      throw new Error(
        "Invalid token"
      );

    }

  }

};