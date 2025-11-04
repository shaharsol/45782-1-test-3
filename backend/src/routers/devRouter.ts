import { Router } from "express";
import { getDevGroups } from "../controllers/devGroups/devGroupsController";

const router = Router()

router.get('/', getDevGroups)

export default router