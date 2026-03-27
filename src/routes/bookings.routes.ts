import express, { Request, Response } from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
// import * as bookingController from "@/controllers/booking.controller";

const bookingRouter: express.Router = express.Router();


bookingRouter.use(authMiddleware);


export default bookingRouter;