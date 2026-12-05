import { UserService } from "./UserService";
import type { User } from "./UserService";

describe("UserService", () => {
  const mockDb: User[] = [];
  const userService = new UserService(mockDb);

  it("deve adicionar um novo usuário", () => {
    const mockConsole = jest.spyOn(global.console, "log");
    userService.createUser("keven");

    expect(mockConsole).toHaveBeenCalledWith("DB atualizado", mockDb);
  });
});
