import { Router } from "express";
import { MeetingsByGroup, createMeeting } from "../controllers/meetings/meetingsController";
import validation from "../middlewares/body-validator";
import { newMeetingValidator } from "../controllers/meetings/validator";

const router = Router()

router.get('/:id', MeetingsByGroup)
router.post('/', validation(newMeetingValidator), createMeeting)
export default router