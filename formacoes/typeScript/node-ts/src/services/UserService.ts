export interface User {
  name: string;
  email: string;
}

const db = [
  {
    name: "keven",
    email: "keven@gmail.com",
  },
  {
    name: "vitor",
    email: "vitor@gmail.com",
  },
];

export class UserService {
  db: User[];

  constructor(database = db) {
    this.db = database;
  }

  createUser = (name: string, email: string) => {
    const user = {
      name,
      email,
    };

    this.db.push(user);
    console.log("DB atualizado", this.db);
  };

  getAllUsers = () => {
    return this.db;
  };

  deleteUser = (email: string | string[]) => {
    const index = this.db.findIndex((d) => d.email === email);

    this.db.splice(index, 1);
    console.log("DB atualizado", this.db);
  };
}
