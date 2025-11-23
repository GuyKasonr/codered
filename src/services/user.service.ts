import { prisma } from "../config/db";
import { User } from "../models/user.model";

export const createUser = async (data: Partial<User>) => {
  return prisma.user.create({ data });
};

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};

export const updateUser = async (id: string, data: Partial<User>) => {
  return prisma.user.update({ where: { id }, data });
};

