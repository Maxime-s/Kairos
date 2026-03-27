import express, { Request, Response } from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
// import * as userController from "@/controllers/user.controller";

const userRouter: express.Router = express.Router();


userRouter.use(authMiddleware);


export default userRouter;