import Joi from "joi";

export const newMeetingValidator = Joi.object({
    name: Joi.string().required(),
    devGroupId: Joi.string().guid({ version: 'uuidv4' }).required(),
    startDate: Joi.date().required(),
    endDate: Joi.date().required(),
    description: Joi.string().required(),
    room: Joi.string().required()
});
