"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUser = exports.getUserById = exports.createUser = void 0;
const db_1 = require("../config/db");
const createUser = async (data) => {
    return db_1.prisma.user.create({ data });
};
exports.createUser = createUser;
const getUserById = async (id) => {
    return db_1.prisma.user.findUnique({ where: { id } });
};
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    return db_1.prisma.user.update({ where: { id }, data });
};
exports.updateUser = updateUser;
