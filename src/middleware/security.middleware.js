import aj from "../config/arcjet.js";

export const securityMiddleware =
  async (req, res, next) => {

    try {

      const decision =
        await aj.protect(req, {
          requested: 1
        });

      console.log(
        "Arcjet decision:",
        decision.conclusion
      );

      if (decision.isDenied()) {

        return res.status(429).json({
          error: "Too many requests",
        });

      }

      next();

    } catch (error) {

      console.error(
        "Arcjet error:",
        error
      );

      next(error);

    }

  };