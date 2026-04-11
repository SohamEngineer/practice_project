import aj from "../config/arcjet.js";

export const arcjetMiddleware =
  async (req, res, next) => {

    const decision =
      await aj.protect(req);

    if (decision.isDenied()) {

      return res.status(429).json({
        error: "Too many requests",
      });

    }

    next();
  };