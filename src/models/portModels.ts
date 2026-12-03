import { prisma } from "../configs/prisma.js"


export const getAllPosts = async () => {

    return void prisma.post.findMany()
}

export const newPosts = async (title: any, content: any, authorEmail: any) => {

    const newPort = await prisma.post.create({

        data: {
            title,
            content,
            author: { connect: { email: authorEmail } }
        }

    })
    return {
        title: newPort.title,
        content: newPort.content,
    }

}