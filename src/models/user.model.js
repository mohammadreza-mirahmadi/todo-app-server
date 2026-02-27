import { Schema, model } from "mongoose";

const userSchema = Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required!"],
      minlength: [3, "Use at least three characters."],
      maxlength: [20, "No more than 20 characters are allowed."],
      unique: true,
      trim: true,
      match: [
        /^[a-zA-Z0-9_]+$/,
        "Username can only contain letters, numbers and underscore",
      ],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
      index: true,
    },
    avatar: {
      type: String,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      validate: {
        validator: function (value) {
          return (
            /[a-z]/.test(value) && // lowercase
            /[A-Z]/.test(value) && // uppercase
            /\d/.test(value) && // number
            /[@$!%*?&#]/.test(value) // special char
          );
        },
        message:
          "Password must contain uppercase, lowercase, number and special character",
      },
      select: false, // Exclude password from query results by default (به صورت پیشفرض این فیلد موقع درخواست به کاربر برگردانده نمیشود.)
    },
  },
  { timestamps: true },
);

const User = model("User", userSchema);
export default User;
