import { NextFunction, Request, Response } from "express";
import DevTeam from "../../models/DevTeam";

export async function getAll(req: Request, res: Response, next: NextFunction) {
    try {
        const devTeams = await DevTeam.findAll()
        res.json(devTeams)
    } catch (e) {
        next(e)
    }
}

