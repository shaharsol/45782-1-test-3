import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';

// Generic validation middleware function
export const validate = (schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body, {
        abortEarly: false, // Return all errors found, not just the first one
        allowUnknown: false, // Disallow keys not defined in the schema
    });

    if (error) {
        // Map Joi details into a readable array of error messages
        const details = error.details.map(d => ({
            field: d.context?.key,
            message: d.message.replace(/['"]/g, ''), // Clean up quotes
        }));
        
        // Respond with a 400 Bad Request and the validation errors
        return res.status(400).json({
            status: 'Validation Error',
            errors: details,
        });
    }

    // Validation passed, continue to the controller
    next();
};