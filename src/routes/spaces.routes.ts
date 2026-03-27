import express, { Request, Response } from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
// import * as spaceController from "@/controllers/space.controller";

const spaceRouter: express.Router = express.Router();


spaceRouter.use(authMiddleware);


export default spaceRouter;