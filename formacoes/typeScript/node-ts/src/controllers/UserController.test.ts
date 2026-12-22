import { UserService } from "../services/UserService";
import { UserController } from "./UserController";
import { Request } from "express";
import { makeMockRequest } from "../__mocks__/mockRequest.mock";
import { makeMockResponse } from "../__mocks__/mockResponse.mock";

const mockUserService = {
  createUser: jest.fn(),
  getUser: jest.fn(),
};

jest.mock("../services/UserService", () => {
  return {
    UserService: jest.fn().mockImplementation(() => {
      return mockUserService;
    }),
  };
});

describe("UserController", () => {
  const userController = new UserController();
  const mockResponse = makeMockResponse();

  it("deve adicionar um novo usuário", () => {
    const mockRequest = {
      body: {
        name: "teste",
        email: "teste@gmail.com",
        password: "123",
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
      body: {
        email: "teste@gmail.com",
        password: "123",
      },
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

  it("deve retornar uma mensagem de erro caso o usuário não informe o password", () => {
    const mockRequest = {
      body: {
        name: "teste",
        email: "teste@gmail.com",
      },
    } as Request;

    userController.createUser(mockRequest, mockResponse);

    expect(mockResponse.state).toEqual({
      status: 400,
      json: {
        message: "Bad request: Senha obrigatório",
      },
    });
  });

  it("deve retornar o usuário com o userId informado", () => {
    const mockRequest = makeMockRequest({
      params: {
        userId: "0",
      },
    }) as Request<{ userId: string }>;

    userController.getUser(mockRequest, mockResponse);

    expect(mockUserService.getUser).toHaveBeenCalledWith("0");
    expect(mockResponse.state.status).toBe(200);
  });

  /*it("deve deletar um usuário", () => {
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
  });*/
});
