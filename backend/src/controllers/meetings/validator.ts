import Joi from 'joi';

export const createMeetingSchema = Joi.object({
    teamId: Joi.number().required(),
    startDatetime: Joi.date().required(),
    endDatetime: Joi.date().required().greater(Joi.ref('startDatetime')),
    description: Joi.string().required()
});
