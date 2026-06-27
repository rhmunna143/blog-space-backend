import { type Request, type Response } from "express";
import { userService } from "./user.service.js";

const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  const users = await userService.getAllUsers();
  res.json(users);
};

export const userController = {
  getAllUsers,
};
