export interface User {
  name: string;
}

const db = [
  {
    name: "keven",
  },
  {
    name: "vitor",
  },
];

export class UserService {
  db: User[];

  constructor(database = db) {
    this.db = database;
  }

  createUser = (name: string) => {
    const user = {
      name,
    };

    this.db.push(user);
    console.log("DB atualizado", this.db);
  };

  getAllUsers = () => {
    return this.db;
  };
}
