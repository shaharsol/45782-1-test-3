import Joi from "joi";

export const newMeetingValidator = Joi.object({
    teamId: Joi.string().uuid().required(),
    dateOfStart: Joi.date().min('now').required().messages({
      'date.base': 'Start date must be a valid date',
      'date.min': 'Start date cannot be in the past'
    }),
    dateOfEnd: Joi.date().greater(Joi.ref('dateOfStart')).required().messages({
      'date.base': 'End date must be a valid date',
      'date.greater': 'End date must be after start date'
    }),
    description: Joi.string().min(3).max(255).required(),
    meetingRoom: Joi.string().min(3).max(100).required()
})

// export const updatePostValidator = newPostValidator

export const meetingsByTeamIdValidator = (paramName: string) => Joi.object({
    [paramName]: Joi.string().uuid().required()
})