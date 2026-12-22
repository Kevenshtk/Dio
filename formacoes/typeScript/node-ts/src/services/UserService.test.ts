import { UserService } from "./UserService";
import * as jwt from "jsonwebtoken";

jest.mock("../repository/UserRepository");
jest.mock("jsonwebtoken");

const mockUserRepository = require("../repository/UserRepository");

describe("UserService", () => {
  const userService = new UserService(mockUserRepository);
  const mockUser = {
    id: "0",
    name: "teste",
    email: "teste@gmail.com",
    password: "123",
  };

  it("deve adicionar um novo usuário", async () => {
    mockUserRepository.createUser = jest
      .fn()
      .mockImplementation(() => Promise.resolve(mockUser));

    const response = await userService.createUser(
      "teste",
      "teste@gmail.com",
      "123",
    );

    expect(mockUserRepository.createUser).toHaveBeenCalled();
    expect(response).toMatchObject({
      id: "0",
      name: "teste",
      email: "teste@gmail.com",
      password: "123",
    });
  });

  it("deve retornar um token de usuário ", async () => {
    jest
      .spyOn(userService, "getAutenticatedUser")
      .mockImplementation(() => Promise.resolve(mockUser));

    jest.spyOn(jwt, "sign").mockImplementation(() => "token");

    const token = await userService.getToken("teste@gmail.com", "123");

    expect(token).toBe("token");
  });

  it("deve retornar um erro caso não encontre um usuário", async () => {
    jest
      .spyOn(userService, "getAutenticatedUser")
      .mockImplementation(() => Promise.resolve(null));

    await expect(userService.getToken("invalid@gmail.com", "123")).rejects.toThrow(new Error("Email/password invalid!"))
  });

  /*it("deve remover um usuário", () => {
    const mockConsole = jest.spyOn(global.console, "log");
    userService.deleteUser("keven@gmail.com");

    expect(mockConsole).toHaveBeenCalledWith("DB atualizado", mockDb);
  });*/
});
