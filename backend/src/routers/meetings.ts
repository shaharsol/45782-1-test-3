import { Router } from 'express';
import { 
    getTeams, 
    getMeetingsByTeamId, 
    addMeeting 
} from '../controllers/meeting';
import { validate } from '../middlewares/validation';
import { addMeetingSchema } from '../validation/meetingValidator';

const router = Router();

// Endpoint to get the list of teams (for the dropdown)
// GET /api/teams
router.get('/teams', getTeams);

// Endpoint to get all meetings for a specific team
// GET /api/meetings/team/:teamId
router.get('/meetings/team/:teamId', getMeetingsByTeamId);

// Endpoint to add a new meeting
// POST /api/meetings
router.post(
    '/meetings', 
    validate(addMeetingSchema), // Apply the Joi validation middleware first
    addMeeting // Then run the controller logic
);

export default router;