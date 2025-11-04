import { Request, Response } from "express";
import Team from "../../models/Team";

export const getAll = async (req: Request, res: Response) => {
    try {
        const teams = await Team.findAll();
        res.json(teams);
    } catch (error) {
        console.error('Error getting teams:', error);
        res.status(500).json({ error: 'Failed to get teams' });
    }
};
