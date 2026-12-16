import { EntityManager } from "typeorm";

interface MockEntityManager {
  saveReturn?: object | [object];
  findOneReturn?: object;
}

export const getMockEntityManager =
  async ({saveReturn = undefined, findOneReturn = undefined}: MockEntityManager): Promise<EntityManager> => {
    const manger: Partial<EntityManager> = {};

    manger.save = jest.fn().mockImplementation(() => Promise.resolve(saveReturn));
    manger.findOne = jest.fn().mockImplementation(() => Promise.resolve(findOneReturn))

    return manger as EntityManager;
  };
