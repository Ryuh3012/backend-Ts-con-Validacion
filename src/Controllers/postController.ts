import { getAllPosts, newPosts } from "../models/portModels.js";


export const getAllPost = async (req: any, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { post?: undefined; message?: string; }): any; new(): any; }; }; }) => {

    try {

        const post = await getAllPosts()

        return void res.status(200).json({
            post
        })

    } catch (error) {
        console.log(error);
        return void res.status(500).json({ message: "Error en el Server" })
    }

}

export const newPost = async (req: { body: { title: any; content: any; authorEmail: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message: string; post?: { title: string; content: string | null; }; }): any; new(): any; }; }; }) => {

    try {
        const { title, content, authorEmail } = req?.body

        const post = await newPosts(title, content, authorEmail)

        return void res.status(201).json({
            message: "El post se ha creado",
            post
        })

    } catch (error) {
        console.log(error);
        return void res.status(500).json({ message: "Error en el Server" })
    }

}