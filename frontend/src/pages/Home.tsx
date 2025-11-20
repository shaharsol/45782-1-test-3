import { useEffect, useState } from 'react';
import { Team, Meeting } from '../models/types';
import { MeetingService } from '../services/apiService';

export default function Home() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [selectedTeamId, setSelectedTeamId] = useState<string>('');
    const [meetings, setMeetings] = useState<Meeting[]>([]);

    useEffect(() => {
        MeetingService.getAllTeams().then(setTeams).catch(console.error);
    }, []);

    useEffect(() => {
        if (selectedTeamId) {
            MeetingService.getMeetingsByTeam(selectedTeamId).then(setMeetings).catch(console.error);
        } else {
            setMeetings([]);
        }
    }, [selectedTeamId]);

    return (
        <div className="card">
            <h2>📅 View Schedule</h2>
            <div className="form-group">
                <label>Select Team:</label>
                <select value={selectedTeamId} onChange={(e) => setSelectedTeamId(e.target.value)}>
                    <option value="">-- Select a Team --</option>
                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
            </div>

            <div className="meeting-list">
                {meetings.length > 0 ? meetings.map(m => (
                    <div key={m.id} className="meeting-card">
                        <div className="meeting-time">
                            {new Date(m.start_datetime).toLocaleString()} - {new Date(m.end_datetime).toLocaleTimeString()}
                        </div>
                        <h3>{m.description}</h3>
                        <p>📍 {m.room}</p>
                    </div>
                )) : (
                    selectedTeamId && <p>No meetings found for this team.</p>
                )}
            </div>
        </div>
    );
}