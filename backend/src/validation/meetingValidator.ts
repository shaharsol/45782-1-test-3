import * as Joi from 'joi';

// Define the validation schema for adding a new meeting
export const addMeetingSchema = Joi.object({
    // team_id must be a UUID string and is required
    team_id: Joi.string().uuid({ version: ['uuidv4'] }).required().messages({
        'string.base': 'Team ID must be a string.',
        'string.uuid': 'Team ID must be a valid UUID.',
        'any.required': 'Team ID is required.'
    }),

    // start_datetime must be a valid date string and is required
    start_datetime: Joi.date().iso().required().messages({
        'date.base': 'Start date/time must be a valid date format (e.g., YYYY-MM-DDTHH:mm:ssZ).',
        'any.required': 'Start date/time is required.'
    }),

    // end_datetime must be a valid date string and is required, and must be after the start_datetime
    end_datetime: Joi.date().iso().required().greater(Joi.ref('start_datetime')).messages({
        'date.base': 'End date/time must be a valid date format (e.g., YYYY-MM-DDTHH:mm:ssZ).',
        'any.required': 'End date/time is required.',
        'date.greater': 'End date/time must be after the start date/time.'
    }),

    // description must be a string, required, and have a minimum length
    description: Joi.string().min(5).max(1000).required().messages({
        'string.base': 'Description must be text.',
        'string.min': 'Description must have at least 5 characters.',
        'any.required': 'Description is required.'
    }),

    // room must be a string and is required
    room: Joi.string().min(2).max(100).required().messages({
        'string.base': 'Room must be text.',
        'any.required': 'Room is required.'
    }),
});