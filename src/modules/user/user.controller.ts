import { Request, Response } from "express"
import { UserService } from "./user.service"

const createUser = async (req: Request, res: Response) => {
    const result = await UserService.createUser(req.body)
    res.status(201).json(result)
    // console.log("create user controller file", result)
}

const getAllUsersDB = async (req: Request, res: Response) => {
    const result = await UserService.getAllUsersDB()
    res.status(200).json(result)    
}

const getUserById = async (req: Request, res: Response) => {
    // const id = parseInt();
    const result = await UserService.getUserById(Number(req.params.id));
    if (result) {
        res.status(200).json(result);
    } else {
        res.status(404).json({ message: "User not found" });
    }   
}

const updateUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const result = await UserService.updateUser(id, req.body);
    res.status(200).json(result);
};

const deleteUser = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await UserService.deleteUser(id);
    res.status(200).json({ message: "User deleted successfully" });
};


export const UserController = {
    createUser,
    getAllUsersDB,
    getUserById,
    updateUser,
    deleteUser
}