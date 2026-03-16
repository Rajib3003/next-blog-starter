import { Router } from "express";
import { UserController } from "./user.controller";

const router = Router()
router.get(
    "/",
    UserController.getAllUsersDB
)
router.post(
    "/",
    UserController.createUser
)
router.get(
    "/:id",
    UserController.getUserById
)
router.put(
    "/:id",
    UserController.updateUser
)
router.delete(
    "/:id",
    UserController.deleteUser
)
export const UserRoutes = router    