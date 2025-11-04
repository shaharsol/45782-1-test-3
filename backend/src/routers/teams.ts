import { Router } from "express";
import * as controller from "../controllers/teams/controller";

const router = Router();

router.get('/', controller.getAll);

export default router;
