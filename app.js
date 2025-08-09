import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRouter from "./routes/userRouter.js";

dotenv.config();

const app = express();

app.use(express.json());

const mongourl = process.env.MONGO_URL;
console.log("Mongo URL:", mongourl);

mongoose.connect(mongourl)
    .then(() => console.log("MongoDB connection established successfully"))
    .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/users", userRouter);

const PORT = process.env.PORT || 3010;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
