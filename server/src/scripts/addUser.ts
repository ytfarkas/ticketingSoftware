import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Users from "../models/Users";

dotenv.config();

mongoose.connect(process.env.MONGO_URI!).then(async () => {
  console.log("Connected to MongoDB");

  const hashedPassword = await bcrypt.hash("123456", 10);
  const user = new Users({
    name: "Yehuda Farkas",
    email: "yehuda@example.com",
    password: hashedPassword
  });

  await user.save();
  console.log("User added!");
  mongoose.connection.close();
});
