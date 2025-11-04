import { Router } from "express";
import validation from "../middlewares/validation";
import { meetingsByTeamIdValidator, newMeetingValidator } from "../controllers/meetings/validator";
import { createMeeting, getAllByTeamId } from "../controllers/meetings/controller";

const router = Router()

router.get('/by-team/:teamId', validation(meetingsByTeamIdValidator("teamId"), "params"), getAllByTeamId)
router.post('/', validation(newMeetingValidator, "body") ,createMeeting)

export default router