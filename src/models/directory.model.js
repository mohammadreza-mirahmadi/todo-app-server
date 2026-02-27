import { model, Schema, Types } from "mongoose";

const directorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "The directory name is required."],
    },
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: [true, "The user ID is required."],
      index: true,
    },
    isDefaultDirectory: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

const Directory = model("Directory", directorySchema);
export default Directory;
