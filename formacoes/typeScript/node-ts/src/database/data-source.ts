import 'reflect-metadata';

import { DataSource } from "typeorm";
import { User } from '../entities/User';

export const AppDataSource = new DataSource({
  type: "better-sqlite3",
  database: "./src/database/db.sqlite",
  synchronize: false,
  logging: true,
  entities: [User],
  migrations: ["src/database/migrations/*.ts"],
});