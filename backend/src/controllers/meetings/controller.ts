import { NextFunction, Request, Response } from "express";

// import { Op } from 'sequelize'
import DevTeam from "../../models/DevTeam";
import Meeting from "../../models/Meeting";


export async function filterByDevTeam(req: Request<{devTeamId: string}>, res: Response, next: NextFunction) {
    try {
        const {meetings}  = await DevTeam.findByPk(req.params.devTeamId, {
            include: [Meeting]
            
        })
        res.json(meetings)
    } catch (e) {
        next(e)
    }
}

export async function createMeeting(req: Request, res: Response, next: NextFunction) {

    try {
        console.log(`the new is: ${req.body}`)
        const newMeeting = await Meeting.create(req.body)
        await newMeeting.reload({include: DevTeam})
        res.json(newMeeting)
    } catch (e) {
        next(e)
    }
}





