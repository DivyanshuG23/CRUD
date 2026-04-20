import jwt from "jsonwebtoken";

const SECRET = "mysecret123";

export const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) return res.json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.json({ msg: "Invalid token" });
  }
};