import { Request, Response } from "express";
import { UserService } from "../services/UserService";

export class UserController {
  userService: UserService;

  constructor(userService = new UserService()) {
    this.userService = userService;
  }

  createUser = (req: Request, res: Response) => {
    const user = req.body;

    if (!user.name) {
      return res.status(400).json({ message: "Bad request: Nome obrigatório" });
    }

    if (!user.email) {
      return res
        .status(400)
        .json({ message: "Bad request: Email obrigatório" });
    }

    if (!user.password) {
      return res
        .status(400)
        .json({ message: "Bad request: Senha obrigatório" });
    }

    this.userService.createUser(user.name, user.email, user.password);

    return res.status(201).json({ message: "usuário criado" });
  };

  getUser = async (req: Request<{ userId: string }>, res: Response) => {
    const { userId } = req.params;
    const user = await this.userService.getUser(userId);

    return res.status(200).json({
      userId: user?.id,
      name: user?.name,
      email: user?.email,
    });
  };

  /*deleteUser = (req: Request, res: Response) => {
    const email = req.params.email;

    if (!email) {
      return res
        .status(400)
        .json({ message: "Bad request: Informe o email do usuário" });
    }

    this.userService.deleteUser(email);

    return res.status(200).json({ message: "usuário deletado" });
  };*/
}
