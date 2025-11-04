import { Router } from "express";
import * as controller from "../controllers/meetings/controller";
import validation from "../middlewares/validation";
import { createMeetingSchema } from "../controllers/meetings/validator";

const router = Router();

router.get('/by-team/:teamId', controller.getByTeamId);
router.post('/', validation(createMeetingSchema), controller.create);

export default router;
