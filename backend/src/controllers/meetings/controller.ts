import { Request, Response } from "express";
import Meeting from "../../models/Meeting";

export const getByTeamId = async (req: Request, res: Response) => {
    try {
        const { teamId } = req.params;
        const meetings = await Meeting.findAll({
            where: { teamId }
        });
        res.json(meetings);
    } catch (error) {
        console.error('Error getting meetings:', error);
        res.status(500).json({ error: 'Failed to get meetings' });
    }
};

export const create = async (req: Request, res: Response) => {
    try {
        const { teamId, startDatetime, endDatetime, description } = req.body;
        
        const meeting = await Meeting.create({
            teamId,
            startDatetime,
            endDatetime,
            description
        });
        
        res.status(201).json(meeting);
    } catch (error) {
        console.error('Error creating meeting:', error);
        res.status(500).json({ error: 'Failed to create meeting' });
    }
};
