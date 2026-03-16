import { prisma } from '../../config/db';
import { Prisma, User } from '../../generated/prisma/client';


const createUser = async (Payload: Prisma.UserCreateInput): Promise<User> => {
    try {
        console.log("create user service file", Payload);
        const createUser = await prisma.user.create({
            data: Payload
        });        
        return createUser ;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error; 
    }
}
const getAllUsersDB = async () => {
    try {
        const result = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                status: true,
                phone: true
            }
        });
        return result;
    } catch (error) {
        console.error("Error fetching users:", error);
        throw error;
    }
}

const getUserById = async (id: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                status: true,
                phone: true
            }
        });
        return user;
    } catch (error) {
        console.error(`Error fetching user with id ${id}:`, error);
        throw error;
    }
}

const updateUser = async (id: number, Payload: Prisma.UserUpdateInput) => {
    try {
        const updatedUser = await prisma.user.update({
            where: { id },
            data: Payload
        });
        return updatedUser;
    } catch (error) {
        console.error(`Error updating user with id ${id}:`, error);
        throw error;
    }
}
const deleteUser = async (id: number) => {
    try {
        await prisma.user.delete({
            where: { id }
        });
    } catch (error) {
        console.error(`Error deleting user with id ${id}:`, error);
        throw error;
    }
}

export const UserService = {
    createUser,
    getAllUsersDB,
    getUserById,
    updateUser,
    deleteUser
}