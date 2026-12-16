import { UserService } from "./UserService";

jest.mock("../repository/UserRepository");

const mockUserRepository = require("../repository/UserRepository");

describe("UserService", () => {
  const userService = new UserService(mockUserRepository);

  it("deve adicionar um novo usuário", async () => {
    mockUserRepository.createUser = jest.fn().mockImplementation(() =>
      Promise.resolve({
        id: "0",
        name: "teste",
        email: "teste@gmail.com",
        password: "123",
      }),
    );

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

  /*it("deve remover um usuário", () => {
    const mockConsole = jest.spyOn(global.console, "log");
    userService.deleteUser("keven@gmail.com");

    expect(mockConsole).toHaveBeenCalledWith("DB atualizado", mockDb);
  });*/
});
