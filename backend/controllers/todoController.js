import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    userId: req.user.id,
    text: req.body.text,
  });

  res.json(todo);
};

export const getTodos = async (req, res) => {
  const todos = await Todo.find({ userId: req.user.id });
  res.json(todos);
};

export const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

export const updateTodo = async (req, res) => {
  const updated = await Todo.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text },
    { new: true }
  );

  res.json(updated);
};