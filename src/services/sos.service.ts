import { prisma } from "../config/db";
import { SOS } from "../models/sos.model";

export const createSOS = async (data: Partial<SOS>) => {
  return prisma.sOS.create({ data });
};

export const endSOS = async (sosId: string) => {
  return prisma.sOS.update({ where: { id: sosId }, data: { active: false } });
};

export const getActiveSOS = async (userId: string) => {
  return prisma.sOS.findFirst({ where: { userId, active: true } });
};

