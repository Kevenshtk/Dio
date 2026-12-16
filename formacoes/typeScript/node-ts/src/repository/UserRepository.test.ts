import { EntityManager } from "typeorm";
import { User } from "../entities/User";
import { getMockEntityManager } from "../__mocks__/mockEntityManager.mock";
import { UserRepository } from "./UserRepository";

describe("UserRepository", () => {
  let userRepository: UserRepository;
  let mangerMock: Partial<EntityManager>

  const mockUser: User = {
    id: "0",
    name: "teste",
    email: "teste@gmail.com",
    password: "teste123",
  };

  beforeAll(async () => {
    mangerMock = await getMockEntityManager({saveReturn: mockUser});
    userRepository = new UserRepository(mangerMock as EntityManager);
  });

  it("deve cadastrar um novo usuário no banco de dados", async () => {
    const response = await userRepository.createUser(mockUser);

    expect(mangerMock.save).toHaveBeenCalled();
    expect(response).toMatchObject(mockUser);
  });
});
