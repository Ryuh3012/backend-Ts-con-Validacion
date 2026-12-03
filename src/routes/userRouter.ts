import { Router } from "express";

import { validateBody } from "../middlewares/validateBody.js";
import { userCreateSchema } from "../schemas/userSchemas.js";
import { getAllUser, signUp } from "../Controllers/userController.js";

const router = Router()

router.get('/', getAllUser)
router.post('/signUp', validateBody(userCreateSchema), signUp)



export default router