import { useState, useEffect } from 'react';
import './NewMeeting.css';
import { Team } from '../../../models/Team';
import { MeetingDraft } from '../../../models/MeetingDraft';
import teamsService from '../../../services/teams';
import meetingsService from '../../../services/meetings';
import { useNavigate } from 'react-router-dom';

export default function NewMeeting() {
    const navigate = useNavigate();
    const [teams, setTeams] = useState<Team[]>([]);
    const [loading, setLoading] = useState(false);
    
    const [formData, setFormData] = useState<MeetingDraft>({
        teamId: 0,
        startDatetime: '',
        endDatetime: '',
        description: ''
    });

    const [errors, setErrors] = useState({
        teamId: '',
        startDatetime: '',
        endDatetime: '',
        description: ''
    });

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'teamId' ? Number(value) : value
        }));
        setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const validate = (): boolean => {
        const newErrors = {
            teamId: '',
            startDatetime: '',
            endDatetime: '',
            description: ''
        };

        if (!formData.teamId) {
            newErrors.teamId = 'Please select a team';
        }
        if (!formData.startDatetime) {
            newErrors.startDatetime = 'Start date and time is required';
        }
        if (!formData.endDatetime) {
            newErrors.endDatetime = 'End date and time is required';
        }
        if (formData.startDatetime && formData.endDatetime && formData.endDatetime <= formData.startDatetime) {
            newErrors.endDatetime = 'End time must be after start time';
        }
        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== '');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setLoading(true);
        try {
            await meetingsService.create(formData);
            alert('Meeting added successfully!');
            setFormData({
                teamId: 0,
                startDatetime: '',
                endDatetime: '',
                description: ''
            });
            navigate('/meetings');
        } catch (error) {
            console.error('Error creating meeting:', error);
            alert('Failed to add meeting');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='NewMeeting'>
            <h2>Add New Meeting</h2>
            
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="teamId">
                        Team: *
                    </label>
                    <select
                        id="teamId"
                        name="teamId"
                        value={formData.teamId}
                        onChange={handleChange}
                        disabled={loading}
                    >
                        <option value="">-- Select Team --</option>
                        {teams.map(team => (
                            <option key={team.id} value={team.id}>
                                {team.name}
                            </option>
                        ))}
                    </select>
                    {errors.teamId && <span className="error-message">{errors.teamId}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="startDatetime">
                        Start Date & Time: *
                    </label>
                    <input
                        type="datetime-local"
                        id="startDatetime"
                        name="startDatetime"
                        value={formData.startDatetime}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {errors.startDatetime && <span className="error-message">{errors.startDatetime}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="endDatetime">
                        End Date & Time: *
                    </label>
                    <input
                        type="datetime-local"
                        id="endDatetime"
                        name="endDatetime"
                        value={formData.endDatetime}
                        onChange={handleChange}
                        disabled={loading}
                    />
                    {errors.endDatetime && <span className="error-message">{errors.endDatetime}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="description">
                        Description: *
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        disabled={loading}
                        rows={4}
                    />
                    {errors.description && <span className="error-message">{errors.description}</span>}
                </div>

                <div className="form-actions">
                    <button type="submit" disabled={loading}>
                        {loading ? 'Adding...' : 'Add Meeting'}
                    </button>
                    <button 
                        type="button" 
                        onClick={() => navigate('/meetings')} 
                        disabled={loading}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
