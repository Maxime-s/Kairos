import express, { Request, Response } from "express";
import db from "@/lib/db";
import  authRouter from "@/routes/auth.routes"
import userRouter from "./routes/users.routes";
import bookingRouter from "./routes/bookings.routes";
import spaceRouter from "./routes/spaces.routes";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "@/lib/auth";

const app = express();
const PORT = 3000;

// Better Auth handler BEFORE express.json()
// app.all("/api/{*splat}", toNodeHandler(auth));

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Bienvenue sur Kairos" });
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/space", spaceRouter);

app.listen(PORT, async () => {
  console.log(`Server is running on port${PORT}`);
  try {
    await db.$connect();
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
});