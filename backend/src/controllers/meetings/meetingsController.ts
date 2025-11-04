import { NextFunction, Request, Response } from "express";
import Meeting from "../../models/Meeting";
import DevelopmentGroup from "../../models/DevGroup";
import { Op } from 'sequelize';

export async function MeetingsByGroup(req: Request<{ id: string }>, res: Response, next: NextFunction) {
    try {
        const { id } = req.params;
        const groupMeetings = await DevelopmentGroup.findByPk(id, {
            include: [{
                model: Meeting
            }]
        })
        // TS crashes the whole app if i don't explicitly state that it's either the meetings or an empty array
        res.json(groupMeetings?.meetings || []);

    } catch (e) {
        next(e)
    }
}


export async function createMeeting(req: Request, res: Response, next: NextFunction) {
    try {
        const { devGroupId, startDate, endDate } = req.body;

        const start = new Date(startDate);
        const end = new Date(endDate);

        const overlapping = await Meeting.findOne({
            where: {
                devGroupId,
                startDate: { [Op.lt]: end },
                endDate: { [Op.gt]: start }
            }
        });

        if (overlapping)
            return res.status(400).json({ error: 'Meeting overlaps with another meeting in this group' });

        const newMeeting = await Meeting.create({
            ...req.body,
            startDate: start,
            endDate: end
        });

        await newMeeting.reload();
        res.json(newMeeting);
    } catch (e) {
        next(e);
    }
}

