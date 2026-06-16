import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import taskRouter from "./controllers/taskController.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/task", taskRouter);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    console.log("MongoDB Connected!");
    app.listen(PORT, () => {
        console.log(`TaskServices running on port ${PORT}`);
    });
}).catch((err) => {
    console.log("DB Connection Error:", err);
});