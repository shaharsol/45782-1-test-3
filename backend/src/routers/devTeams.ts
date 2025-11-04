import { Router } from "express";
import {  getAll } from "../controllers/devTeams/controller";
// import { productByIdValidator } from "../controllers/meetings/validator";
// import validation from "../middlewares/validation";

const router = Router()

router.get('/', getAll)


export default router