import { UserService } from "./UserService";
import type { User } from "./UserService";

describe("UserService", () => {
  const mockDb: User[] = [];
  const userService = new UserService(mockDb);

  it("deve adicionar um novo usuário", () => {
    const mockConsole = jest.spyOn(global.console, "log");
    userService.createUser("keven", "keven@gmail.com");

    expect(mockConsole).toHaveBeenCalledWith("DB atualizado", mockDb);
  });

  it("deve remover um usuário", () => {
    const mockConsole = jest.spyOn(global.console, "log");
    userService.deleteUser("keven@gmail.com");

    expect(mockConsole).toHaveBeenCalledWith("DB atualizado", mockDb);
  });
});
