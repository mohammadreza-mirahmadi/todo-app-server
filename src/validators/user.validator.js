const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUpdateUser = (req, _, next) => {
  const { username, email, password, avatar } = req.body;

  if (username) {
    if (typeof username !== "string" || username.trim().length < 3) {
      return next({
        statusCode: 400,
        message: "Username must be a string with at least 3 characters",
      });
    }
  }

  if (email) {
    if (!isEmailValid(email)) {
      return next({ statusCode: 400, message: "Invalid email format" });
    }
  }

  if (password) {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#]).{8,}$/;
    if (!passwordRegex.test(password)) {
      return next({
        statusCode: 400,
        message:
          "Password must contain uppercase, lowercase, number and special character",
      });
    }
  }

  // چه از طزیق کامپیوتر و چه از طریق لینک قبول است
  if (avatar) {
    const isBase64Image =
      /^data:image\/(jpeg|jpg|png|gif|webp|svg\+xml);base64,/.test(avatar);
    const isValidUrl =
      /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|svg)(\?.*)?$/i.test(avatar);

    if (!isBase64Image && !isValidUrl) {
      return next({
        statusCode: 400,
        message: "Avatar must be a valid image file or URL",
      });
    }
  }

  next();
};
