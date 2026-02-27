import { Schema, Types, model } from "mongoose";

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Task title is required!"],
      trim: true,
      minlength: [3, "Use at least three characters."],
      maxlength: [20, "No more than 20 characters are allowed."],
    },
    description: {
      type: String,
      maxlength: [200, "No more than 200 characters are allowed."],
      default: "",
    },
    completed: {
      type: Boolean,
      default: false,
    },
    important: {
      type: Boolean,
      default: false,
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required!"],
    },
    dirId: {
      type: Types.ObjectId,
      ref: "Directory",
      required: [true, "The directory ID is required."],
    },
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: [true, "The user ID is required."],
      index: true,
    },
  },
  { timestamps: true },
);

const Task = model("Task", taskSchema);
export default Task;
