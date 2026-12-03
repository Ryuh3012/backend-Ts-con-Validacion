import { prisma } from "../configs/prisma.js";


export const getAllUsers = async () => {

    try {

        return prisma.user.findMany()


    } catch (error) {
        console.log(error);
    }

}

export const newUsers = async (email: any, name: any) => {
    const user = await prisma.user.create({
        data: {
            name,
            email,
        },
    }
    )
    return {
        userEmail: user.email,
        userName: user.name
    }
}