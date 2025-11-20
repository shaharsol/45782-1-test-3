/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Hook to redirect after submit
import { Team, NewMeetingDto } from '../models/types';
import { MeetingService } from '../services/apiService';

export default function AddMeeting() {
    const navigate = useNavigate();
    const [teams, setTeams] = useState<Team[]>([]);
    const [formData, setFormData] = useState<NewMeetingDto>({
        team_id: '', start_datetime: '', end_datetime: '', description: '', room: ''
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        MeetingService.getAllTeams().then(setTeams).catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await MeetingService.addMeeting(formData);
            navigate('/'); // Redirect to Home after success
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleChange = (e: any) => setFormData({ ...formData, [e.target.name]: e.target.value });

    return (
        <div className="card">
            <h2>➕ Add New Meeting</h2>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Team</label>
                    <select name="team_id" value={formData.team_id} onChange={handleChange} required>
                        <option value="">Select Team</option>
                        {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                </div>
                <div className="form-group">
                    <label>Start Time</label>
                    <input type="datetime-local" name="start_datetime" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>End Time</label>
                    <input type="datetime-local" name="end_datetime" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea name="description" onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Room</label>
                    <input type="text" name="room" onChange={handleChange} required />
                </div>
                <button type="submit">Save Meeting</button>
            </form>
        </div>
    );
}