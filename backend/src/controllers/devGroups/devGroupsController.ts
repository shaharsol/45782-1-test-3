import { NextFunction, Request, Response } from "express";
import DevelopmentGroup from "../../models/DevGroup";



export async function getDevGroups(req: Request, res: Response, next: NextFunction) {
    try {
        const devGroups = await DevelopmentGroup.findAll()
        res.json(devGroups)
    } catch (e) {
        next(e)
    }

}


