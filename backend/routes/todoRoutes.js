import express from "express";
import { createTodo, getTodos, deleteTodo, updateTodo } from "../controllers/todoController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, createTodo);
router.get("/", auth, getTodos);
router.delete("/:id", auth, deleteTodo);
router.put("/:id", auth, updateTodo);

export default router;