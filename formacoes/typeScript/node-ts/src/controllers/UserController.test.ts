import { UserService } from "../services/UserService";
import { UserController } from "./UserController";
import { Request } from "express";
import { makeMockRequest } from "../__mocks__/mockRequest.mock";
import { makeMockResponse } from "../__mocks__/mockResponse.mock";

describe("UserController", () => {
  const mockUserService: Partial<UserService> = {
    createUser: jest.fn(),
  };
  const userController = new UserController(mockUserService as UserService);

  it("deve adicionar um novo usuário", () => {
    const mockRequest = {
      body: {
        name: "teste",
      },
    } as Request;

    const mockResponse = makeMockResponse();
    userController.createUser(mockRequest, mockResponse);
    
    expect(mockResponse.state).toEqual({
      status: 201,
      json: {
        message: "usuário criado",
      },
    });
  });
});
