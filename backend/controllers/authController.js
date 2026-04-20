import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET = "mysecret123";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.json({ msg: "This email already signup, please login" });
  }

  const hashed = await bcrypt.hash(password, 10);

  await User.create({ name, email, password: hashed });
 
  res.json({ msg: "Signup successful" });
};

export const login = async (req, res) => { 
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, SECRET);

  res.json({ token });
};