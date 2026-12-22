import { AppDataSource } from "../database/data-source";
import { User } from "../entities/User";
import { UserRepository } from "../repository/UserRepository";
import { sign } from "jsonwebtoken";

export class UserService {
  private userRepository: UserRepository;

  constructor(userRepository = new UserRepository(AppDataSource.manager)) {
    this.userRepository = userRepository;
  }

  createUser = async (
    name: string,
    email: string,
    password: string,
  ): Promise<User> => {
    const user = new User(name, email, password);
    return this.userRepository.createUser(user);
  };

  getUser = async (userId: string): Promise<User | null> => {
    return this.userRepository.getUser(userId);
  };

  getAutenticatedUser = async (
    email: string,
    password: string,
  ): Promise<User | null> => {
    return this.userRepository.getUserByEmailAndPassword(email, password);
  };

  getToken = async (email: string, password: string): Promise<string> => {
    const user = await this.getAutenticatedUser(email, password);

    if (!user) {
      throw new Error("Email/password invalid!");
    }

    const tokenData = {
      name: user?.name,
      email: user?.email,
    };

    const tokenKey = "123456789";

    const tokenOptions = {
      subject: user?.id,
    };

    const token = sign(tokenData, tokenKey, tokenOptions);

    return token;
  };
}
