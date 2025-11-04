import { NextFunction, Request, Response } from "express";
import Team from "../../models/Team";

export async function getAll(req: Request, res: Response, next: NextFunction) {
    try {
        const allTeams = await Team.findAll()
        res.json(allTeams)
    } catch(e) {
        next(e)
    }
}