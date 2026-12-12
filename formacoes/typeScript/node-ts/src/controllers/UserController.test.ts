import { UserService } from "../services/UserService";
import { UserController } from "./UserController";
import { Request } from "express";
import { makeMockRequest } from "../__mocks__/mockRequest.mock";
import { makeMockResponse } from "../__mocks__/mockResponse.mock";

describe("UserController", () => {
  const mockUserService: Partial<UserService> = {
    createUser: jest.fn(),
    getAllUsers: jest.fn(),
    deleteUser: jest.fn(),
  };
  const userController = new UserController(mockUserService as UserService);

  it("deve adicionar um novo usuário", () => {
    const mockRequest = {
      body: {
        name: "teste",
        email: "teste@gmail.com",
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

  it("deve retornar uma mensagem de erro caso o usuário não informe o name", () => {
    const mockRequest = {
      body: {},
    } as Request;

    const mockResponse = makeMockResponse();
    userController.createUser(mockRequest, mockResponse);

    expect(mockResponse.state).toEqual({
      status: 400,
      json: {
        message: "Bad request: Nome obrigatório",
      },
    });
  });

  it("deve retornar uma mensagem de erro caso o usuário não informe o email", () => {
    const mockRequest = {
      body: {
        name: "teste",
      },
    } as Request;

    const mockResponse = makeMockResponse();
    userController.createUser(mockRequest, mockResponse);

    expect(mockResponse.state).toEqual({
      status: 400,
      json: {
        message: "Bad request: Email obrigatório",
      },
    });
  });

  it("deve verificar se a função getAllusers está sendo chamada", () => {
    const mockRequest = {} as Request;

    const mockResponse = makeMockResponse();
    const mockGetAllUsers = jest.spyOn(userController, "getAllUsers");

    userController.getAllUsers(mockRequest, mockResponse);

    expect(mockGetAllUsers).toHaveBeenCalledTimes(1);
  });

  it("deve deletar um usuário", () => {
    const mockRequest = {
      params: {
        email: "teste@gmail.com",
      },
    } as Request<{ email: string }>;

    const mockResponse = makeMockResponse();
    userController.deleteUser(mockRequest, mockResponse);

    expect(mockResponse.state).toEqual({
      status: 200,
      json: {
        message: "usuário deletado",
      },
    });
  });

  it("deve retornar uma mensagem de erro caso o não seja informado o email", () => {
    const mockRequest = {
      params: {},
    } as Request;

    const mockResponse = makeMockResponse();
    userController.deleteUser(mockRequest, mockResponse);

    expect(mockResponse.state).toEqual({
      status: 400,
      json: {
        message: "Bad request: Informe o email do usuário",
      },
    });
  });
});
