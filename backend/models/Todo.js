import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  userId: String,
  text: String,
});

export default mongoose.model("Todo", todoSchema);