export const validateBody = (schema: { validate: (arg0: any, arg1: { abortEarly: boolean; stripUnknown: boolean; }) => { error: any; value: any; }; }) => {

    return (req: { body: any }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { message: string; errors: any }): any; new(): any } } }, next: () => void) => {

        const { error, value } = schema.validate(req?.body, {
            abortEarly: false,
            stripUnknown: true
        })
        if (error) {
            const errorMessages = error.details.map((detail: { message: any; }) => {
                return detail.message;
            })
            return void res.status(401).json({
                message: "Errores de validacion ",
                errors: errorMessages
            })

        }
        req.body = value
        next()

    }

}