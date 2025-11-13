import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import ticketRoutes from "./routes/ticketRoutes";
import authRoutes from "./routes/authRoute";



dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/users", authRoutes);
app.use("/api/tickets", ticketRoutes);

mongoose.connect(process.env.MONGO_URI || "").then(() => { 
    console.log("DB Connected");
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}).catch((err) => console.error("DB Not connected", err))