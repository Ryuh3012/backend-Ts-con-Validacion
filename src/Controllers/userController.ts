import { getAllUsers, newUsers } from "../models/userModel.js";

export const getAllUser = async (req: any, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { users?: { createdAt: Date; id: number; email: string; name: string | null; updatedAt: Date; }[] | undefined; message?: string; }): any; new(): any; }; }; }) => {
    try {
        const users = await getAllUsers()

        return res.status(200).json({
            users
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }


}

export const signUp = async (req: { body: { email: any; name: any; }; status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message: string; }): any; new(): any; }; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message: string; user: { userEmail: string; userName: string | null; }; }): any; new(): any; }; }; }) => {

    try {

        const { email, name } = req?.body

        const newUser = await newUsers(email, name)

        return void res.status(201).json({
            message: "Se ha creado fastifactoriamente",
            user: newUser
        })

    } catch (error) {

        console.log(error);
        return req.status(500).json({ message: 'error del servidor' })
    }
} 