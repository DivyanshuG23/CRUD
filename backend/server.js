import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import dns from 'dns';
dns.setServers(['1.1.1.1', '8.8.8.8']);

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); 
app.use("/api/todos", todoRoutes);

mongoose.connect("mongodb+srv://divyanshugangwar663_db_user:Hg2lZDiJLH8fRAFp@cluster0.rwqbfan.mongodb.net/")
  .then(()=>console.log("MongoDB Connected"))
  .catch(err=>console.log(err));

app.listen(5000, () => console.log("Server running on http://localhost:5000"));