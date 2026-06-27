import express, { type Request, type Response } from "express";
import "dotenv/config";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.text());
app.use(express.json());;

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello World!");
});

export default app;