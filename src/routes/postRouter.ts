import { Router } from "express";
import { validateBody } from "../middlewares/validateBody.js";
import { getAllPost, newPost } from "../Controllers/postController.js";
import { postSchemasCreate } from "../schemas/postSchemas.js";



const router = Router()

router.get('/', getAllPost)
router.post('/newPost', validateBody(postSchemasCreate),newPost)

export default router