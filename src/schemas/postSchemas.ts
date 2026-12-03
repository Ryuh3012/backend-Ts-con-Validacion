import Joi from "joi";

export const postSchemasCreate = Joi.object({

    title: Joi.string()
        .strict()
        .required()
        .messages({
            'string.empty': 'El titulo es obligatorio',
        }),
    content: Joi.string()
        .strict()
        .required()
        .messages({
            'string.empty': 'El contenido es obligatorio',
        }),
    authorEmail: Joi.
        string()
        .strict()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': 'Debe ingresar un email válido',
            'string.empty': 'El email es obligatorio'
        })

})