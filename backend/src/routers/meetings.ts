import { Router } from "express";
import validation from "../middlewares/validation";
import { createMeetingValidator, meetingByIdValidator } from "../controllers/meetings/validator";
import { createMeeting, filterByDevTeam } from "../controllers/meetings/controller";


const router = Router()

router.post('/', validation(createMeetingValidator), createMeeting)
router.get('/:devTeamId',validation(meetingByIdValidator), filterByDevTeam)

export default router