import Joi from "joi";

export const userCreateSchema = Joi.object({

    name: Joi.string()
        .strict()
        .required()
        .messages({
            'string.empty': 'El nombre de usuario es obligatorio',
            'string.min': 'El nombre de usuario debe tener al menos 3 caracteres'
        }),
    emal: Joi.
        string()
        .strict()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': 'Debe ingresar un email válido',
            'string.empty': 'El email es obligatorio'
        })

})