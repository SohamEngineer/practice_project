import {
  formatValidationError
} from "../utils/format.js";
import bcrypt from "bcrypt";
import {
  jwtToken
} from "../utils/jwt.js";

import logger from "../config/logger.js";

import {
  signUpSchema
} from "../validations/auth.validation.js";

import {
  cookie
} from "../utils/cookies.js";
import { users } from "../models/user.model.js";
import { db } from "../config/database.js";

export const signup = async (
  req,
  res,
  next
) => {

  try {

    /* ---------------- VALIDATION ---------------- */

    const validationResult =
      signUpSchema.safeParse(
        req.body
      );

    if (!validationResult.success) {

      return res.status(400).json({

        error: "Validation failed",

        details:
          formatValidationError(
            validationResult.error
          ),

      });

    }

    const {
      name,
      email,
      password,
      role
    } = validationResult.data;

    /* ---------------- MOCK USER ---------------- */

    
    /* ---------------- HASH PASSWORD ---------------- */

    const hashedPassword =
      await bcrypt.hash(password, 10);

      /* ---------------- INSERT USER ---------------- */

    const [user] = await db
      .insert(users)
      .values({
        name,
        email,
        password: hashedPassword,
        role,
      })
      .returning();

    /* ---------------- JWT ---------------- */

    const token =
      jwtToken.sign({

        id: user.id,

        email: user.email,

        role: user.role,

      });

    /* ---------------- COOKIE ---------------- */

    cookie.set(
      res,
      "accessToken",
      token
    );

    logger.info(
      `User registered successfully: ${email}`
    );

    return res.status(201).json({

      message: "User registered",

      user,

    });

  } catch (error) {

    logger.error(
      "Signup error",
      {
        message: error.message,
        stack: error.stack,
      }
    );

    next(error);

  }

};