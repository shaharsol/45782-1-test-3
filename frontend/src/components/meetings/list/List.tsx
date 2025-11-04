import { ChangeEvent, useEffect, useState } from 'react'
import './List.css'
import { Team } from '../../../models/Team'
import { Meeting } from '../../../models/Meeting'
import teamsServices from '../../../services/teams'
import meetingsServices from '../../../services/meetings'

export default function List() {

    const [teams, setTeams] = useState<Team[]>([])
    const [selectedTeam, setSelectedTeam] = useState<string>('')
    const [meetings, setMeetings] = useState<Meeting[]>([])

    useEffect(() => {
        (async () => {
            try {
                const teams = await teamsServices.getAll()
                setTeams(teams)
            } catch(e) {
                alert(e)
            }
        })()
    }, [])

    useEffect(() => {
        (async () => {
            try {
                if (selectedTeam) {
                    const meetings = await meetingsServices.getByTeamId(selectedTeam)
                    setMeetings(meetings)
                }
            } catch(e) {
                alert(e)
            }
        })()
    }, [selectedTeam])

    function teamChanged(event: ChangeEvent<HTMLSelectElement>) {
        setSelectedTeam(event.currentTarget.value)
    }

    return (
        <div className='List'>
            <div>
                <select onChange={teamChanged}>
                    <option value="" selected disabled>please choose team</option>
                    {teams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
            <div>

            </div>
                <ul>
                    {meetings.map(({ id, description }) => <li key={id}>{description}</li>)}
                </ul>
            </div>

        </div>
    )
}