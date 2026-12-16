import { AppDataSource } from './database/data-source';
import express, { Request, Response, json } from "express";
import router from "./routes";

const server = express();

AppDataSource.initialize()
  .then(() => {
    console.log('Database connected!');
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });

server.use(json());
server.use(router);

server.get("/", (req: Request, res: Response) => {
  return res.status(200).json({ message: "DioBank API" });
});

server.listen(5000, () => console.log("Server on"));
