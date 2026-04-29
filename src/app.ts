import express from "express";
import cors from "cors";
import authRoutes from "./moduls/auth/auth.route";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;