export const validateCreateDirectory = (req, _, next) => {
  const { name } = req.body;

  if (!name) {
    return next({ statusCode: 400, message: "Directory name is required" });
  }
  if (typeof name !== "string" || name.trim().length < 3) {
    return next({
      statusCode: 400,
      message: "Directory name must be a string with at least 3 characters",
    });
  }

  next();
};

export const validateUpdateDirectory = (req, _, next) => {
  const { id } = req.params;
  const { name } = req.body;

  if (!name) {
    return next({ statusCode: 400, message: "Directory name is required" });
  }
  if (typeof name !== "string" || name.trim().length < 3) {
    return next({
      statusCode: 400,
      message: "Directory name must be a string with at least 3 characters",
    });
  }

  next();
};
