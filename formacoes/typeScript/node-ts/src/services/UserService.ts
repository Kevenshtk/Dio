const db = [
  {
    name: "keven",
  },
  {
    name: "vitor",
  },
];

export class UserService {
  createUser = (name: string) => {
    const user = {
      name,
    };

    db.push(user);
    console.log(db);
  };

  getAllUsers = () => {
    return db;
  };
}
