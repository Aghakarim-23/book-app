import express from "express";
import cors from "cors";
import { PORT, connectDB } from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js"

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.use("/", bookRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
