import { Request, Response } from 'express';
import Meeting from '../models/Meeting'; // Import your Sequelize models
import Team from '../models/Teams'; 
import { Op } from 'sequelize'; // Needed for complex queries if you want to add conflict checks later

// --- Helper Functions ---

// 1. GET: Get a list of all teams (for the dropdown list)
export const getTeams = async (req: Request, res: Response) => {
    try {
        const teams = await Team.findAll({
            attributes: ['id', 'name'], // Only select the fields needed for the dropdown
            order: [['name', 'ASC']],
        });

        res.status(200).json(teams);
    } catch (error) {
        console.error('Error fetching teams:', error);
        res.status(500).json({ message: 'Failed to fetch teams list.' });
    }
};


// 2. GET: Get meetings for a specific team (by teamId)
export const getMeetingsByTeamId = async (req: Request, res: Response) => {
    const { teamId } = req.params;

    // Optional: Basic validation to ensure teamId is a potential UUID
    if (!teamId || teamId.length !== 36) {
        return res.status(400).json({ message: 'Invalid Team ID format.' });
    }

    try {
        const meetings = await Meeting.findAll({
            where: { team_id: teamId },
            // Include the team name for context (optional but helpful)
            include: [{ model: Team, attributes: ['name'] }],
            order: [['start_datetime', 'ASC']],
        });

        res.status(200).json(meetings);
    } catch (error) {
        console.error('Error fetching meetings:', error);
        res.status(500).json({ message: 'Failed to fetch meetings for the team.' });
    }
};

// 3. POST: Add a new meeting
export const addMeeting = async (req: Request, res: Response) => {
    // Validation is already handled by validationMiddleware
    const { team_id, start_datetime, end_datetime, description, room } = req.body;

    try {
        // Optional: Check for meeting conflict (Advanced logic)
        // You would use Sequelize.findAndCountAll with a where clause checking if 
        // the proposed time overlaps with any existing meeting in the room.
        
        const newMeeting = await Meeting.create({
            team_id,
            start_datetime,
            end_datetime,
            description,
            room,
        });

        res.status(201).json({ 
            message: 'Meeting successfully added.',
            meeting: newMeeting,
        });
    } catch (error: any) {
        console.error('Error adding meeting:', error);
        // Catch foreign key errors if team_id is valid UUID but doesn't exist
        if (error.name === 'SequelizeForeignKeyConstraintError') {
             return res.status(404).json({ message: 'The specified team does not exist.' });
        }
        res.status(500).json({ message: 'Failed to add meeting.', error: error.message });
    }
};