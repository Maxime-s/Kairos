import { Request, Response } from "express";
import { createUser, connectUser } from "@/dto/auth.dto";
import * as userService from "@/services/auth.service";

export const getAll = async (req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});
    };
};

export const create = async (req : Request, res : Response) => {
    try {
        const parsed = createUser.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({message : "Données invalides", errors : parsed.error.issues});
        }
        const user = await userService.createUser(req.userId! , parsed.data);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});    
    };
};

export const connect = async (req : Request, res : Response) => {
    try {
        const parsed = connectUser.safeParse(req.body);
        if(!parsed.success){
            return res.status(400).json({message : "Données invalides", errors : parsed.error.issues});
        }
        const user = await userService.connectUser(req.userId! , parsed.data);
        res.status(201).json({message : "Connécté"});
    } catch (error) {
        res.status(500).json({message : "Erreur server", error});    
    };
};