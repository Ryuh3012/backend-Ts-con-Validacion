import express from 'express'

import userRouter from './routes/userRouter.js'
import postRouter from "./routes/postRouter.js"
import { localPort } from './configs/config.js';

const app = express()

//!Da permiso a los formularios
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//*Rutas
app.use('/api/v1/users', userRouter)
app.use('/api/v1/posts', postRouter)

app.listen(localPort, () => { console.log(`Servidor corriendo en el puerto: ${localPort}`); })