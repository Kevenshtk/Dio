import { Router } from "express";
import { UserController } from "./controllers/UserController";

const router = Router();
const userController = new UserController();

router.get("/user", userController.getUser);

router.post("/user", userController.createUser);

//router.delete("/users/:email", userController.deleteUser)

export default router;