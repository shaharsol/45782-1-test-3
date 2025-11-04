import { useState, useEffect } from 'react';
import './List.css';
import { Team } from '../../../models/Team';
import { Meeting } from '../../../models/Meeting';
import teamsService from '../../../services/teams';
import meetingsService from '../../../services/meetings';

export default function List() {
    const [teams, setTeams] = useState<Team[]>([]);
    const [meetings, setMeetings] = useState<Meeting[]>([]);
    const [selectedTeamId, setSelectedTeamId] = useState<number>(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadTeams();
    }, []);

    const loadTeams = async () => {
        try {
            const data = await teamsService.getAll();
            setTeams(data);
        } catch (error) {
            console.error('Error loading teams:', error);
            alert('Failed to load teams');
        }
    };

    const handleTeamChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
        const teamId = Number(event.target.value);
        setSelectedTeamId(teamId);
        
        if (!teamId) {
            setMeetings([]);
            return;
        }

        setLoading(true);
        try {
            const data = await meetingsService.getByTeamId(teamId);
            setMeetings(data);
        } catch (error) {
            console.error('Error loading meetings:', error);
            alert('Failed to load meetings');
        } finally {
            setLoading(false);
        }
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString('he-IL');
    };

    return (
        <div className='List'>
            <h2>Meetings List</h2>
            
            <div className="filter-section">
                <label>
                    Select Team:
                    <select 
                        value={selectedTeamId} 
                        onChange={handleTeamChange}
                        disabled={loading}
                    >
                        <option value="">-- Select Team --</option>
                        {teams.map(team => (
                            <option key={team.id} value={team.id}>
                                {team.name}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            {loading && <div className="loading">Loading...</div>}

            {!loading && meetings.length > 0 && (
                <div className="meetings-container">
                    <h3>Found {meetings.length} meeting(s)</h3>
                    <table className="meetings-table">
                        <thead>
                            <tr>
                                <th>Start</th>
                                <th>End</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            {meetings.map(meeting => (
                                <tr key={meeting.id}>
                                    <td>{formatDateTime(meeting.startDatetime)}</td>
                                    <td>{formatDateTime(meeting.endDatetime)}</td>
                                    <td>{meeting.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {!loading && meetings.length === 0 && selectedTeamId > 0 && (
                <div className="no-meetings">No meetings found for this team</div>
            )}
        </div>
    );
}
