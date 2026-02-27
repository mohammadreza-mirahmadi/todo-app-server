export const validateCreateTask = (req, _, next) => {
  const { title, deadline, dirId } = req.body;

  if (!title) {
    return next({ statusCode: 400, message: "Task title is required!" });
  }
  if (typeof title !== "string" || title.trim().length < 3) {
    return next({
      statusCode: 400,
      message: "Task title must be a string with at least 3 characters!",
    });
  }

  if (!deadline) {
    return next({ statusCode: 400, message: "Task deadline is required!" });
  }

  if (!dirId) {
    return next({ statusCode: 400, message: "Task directory ID is required!" });
  }

  next();
};

export const validateUpdateTask = (req, _, next) => {
  const { title } = req.body;

  if (title) {
    if (typeof title !== "string" || title.trim().length < 3) {
      return next({
        statusCode: 400,
        message: "Task title must be a string with at least 3 characters!",
      });
    }
  }

  next();
};
