"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveSOS = exports.endSOS = exports.createSOS = void 0;
const db_1 = require("../config/db");
const createSOS = async (data) => {
    return db_1.prisma.sOS.create({ data });
};
exports.createSOS = createSOS;
const endSOS = async (sosId) => {
    return db_1.prisma.sOS.update({ where: { id: sosId }, data: { active: false } });
};
exports.endSOS = endSOS;
const getActiveSOS = async (userId) => {
    return db_1.prisma.sOS.findFirst({ where: { userId, active: true } });
};
exports.getActiveSOS = getActiveSOS;
