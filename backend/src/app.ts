import express from 'express';
import cors from 'cors';
import sequelize from './db/sequelize';
import Team from './models/Teams';
import Meeting from './models/Meeting';
import Joi from 'joi';

const app = express();
app.use(cors()); // Allow frontend access
app.use(express.json());

// --- Routes ---

// Get Teams
app.get('/api/teams', async (req, res) => {
    try {
        const teams = await Team.findAll();
        res.json(teams);
    } catch (err) { res.status(500).json(err); }
});

// Get Meetings by Team
app.get('/api/meetings/team/:teamId', async (req, res) => {
    try {
        const meetings = await Meeting.findAll({ where: { team_id: req.params.teamId } });
        res.json(meetings);
    } catch (err) { res.status(500).json(err); }
});

// Add Meeting (With Joi Validation)
app.post('/api/meetings', async (req, res) => {
    const schema = Joi.object({
        team_id: Joi.string().uuid().required(),
        start_datetime: Joi.date().required(),
        end_datetime: Joi.date().greater(Joi.ref('start_datetime')).required(),
        description: Joi.string().required(),
        room: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const meeting = await Meeting.create(req.body);
        res.json({ meeting });
    } catch (err) { res.status(500).json(err); }
});

// Start Server
sequelize.sync().then(() => {
    app.listen(3000, () => console.log('Backend running on port 3000'));
});