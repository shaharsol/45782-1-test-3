import { NextFunction, Request, Response } from "express";
import Team from "../../models/Team";
import Meeting from "../../models/Meeting";

export async function getAllByTeamId(req: Request<{ teamId: string }>, res: Response, next: NextFunction) {
    try {
        const { meetings } = await Team.findByPk(req.params.teamId, {
            include: [Meeting]
        })
        res.json(meetings)
    } catch(e) {
        next(e)
    }
}

export async function createMeeting(req: Request, res: Response, next: NextFunction) {
    try {
        const newMeeting = await Meeting.create(req.body)
        await newMeeting.reload({ include: Team })
        res.json(newMeeting)
    } catch(e) {
        next(e)
    }
}