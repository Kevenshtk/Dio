import { EntityManager } from "typeorm";
import { User } from "../entities/User";

export class UserRepository {
  private manger: EntityManager;

  constructor(manger: EntityManager) {
    this.manger = manger;
  }

  createUser = async (user: User): Promise<User> => {
    return this.manger.save(user);
  };

  getUser = async (id: string): Promise<User | null> => {
    return this.manger.findOne(User, {
      where: {
        id: id,
      },
    });
  };
}
