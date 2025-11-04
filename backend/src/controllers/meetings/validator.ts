import Joi from "joi";
// import { CreatedAt } from "sequelize-typescript";

export const meetingByIdValidator = Joi.object({
    id: Joi.string().uuid().required()
})

export const createMeetingValidator = Joi.object({
    devTeamId: Joi.string().uuid().required(),
    description: Joi.string().min(2).max(255).required(),
    room: Joi.string().required(),
    startedAt: Joi.date().required(),
    endedAt: Joi.date().required()
})