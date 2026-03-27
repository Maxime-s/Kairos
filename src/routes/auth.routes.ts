import express, { Request, Response } from "express";
import { authMiddleware } from "@/middlewares/auth.middleware";
import * as userController from "@/controllers/auth.controller";

const authRouter: express.Router = express.Router();

// Pas utilisé ici
// authRouter.use(authMiddleware);

// ############################################
//              ROUTE TEST
// ############################################
//    GET - Récupérer tous les utilisateurs
// ############################################

authRouter.get("/all", userController.getAll);

// #############################################################
//          Post - Inscription d'un nouveau membre 
// #############################################################

authRouter.post("/sign-up", userController.create);

// #############################################################
//          Post - Connexion avec email et mot de passe
// #############################################################

// authRouter.post("/sign-in", userController.create);

export default authRouter;