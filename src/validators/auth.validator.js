const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRegister = (req, _, next) => {
  const { email, password, username } = req.body;

  // Validate username
  if (!username) {
    return next({ statusCode: 400, message: "Username is required." });
  }
  if (typeof username !== "string" || username.trim().length < 3) {
    return next({
      statusCode: 400,
      message: "Username must be at least 3 characters long.",
    });
  }

  // Validate email
  if (!email) {
    return next({ statusCode: 400, message: "Email is required." });
  }
  if (!isEmailValid(email)) {
    return next({ statusCode: 400, message: "Invalid email format." });
  }

  // Validate password
  if (!password) {
    return next({ statusCode: 400, message: "Password is required." });
  }
  if (typeof password !== "string" || password.trim().length < 8) {
    return next({
      statusCode: 400,
      message: "Password must be at least 8 characters long.",
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  // Validate email
  if (!email) {
    return next({ statusCode: 400, message: "Email is required." });
  }
  if (!isEmailValid(email)) {
    return next({ statusCode: 400, message: "Invalid email format." });
  }

  // Validate password
  if (!password) {
    return next({ statusCode: 400, message: "Password is required." });
  }

  next();
};
