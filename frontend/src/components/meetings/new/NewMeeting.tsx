import { useForm } from 'react-hook-form'
import './NewMeeting.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MeetingDraft } from '../../../models/Meeting-draft'
import { Team } from '../../../models/Team'
import teamsServices from '../../../services/teams'
import meetingsServices from '../../../services/meetings'
import SpinnerButton from '../../common/spinner-button/SpinnerButton'

export default function NewMeeting() {

    const { register, handleSubmit, reset } = useForm<MeetingDraft>()

    const [teams, setTeams] = useState<Team[]>([])
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

    const navigate = useNavigate()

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

    async function submit(draft: MeetingDraft) {
        try {
            setIsSubmitting(true)

            const payload = {
            ...draft,
            dateOfStart: new Date(draft.dateOfStart).toISOString(),
            dateOfEnd: new Date(draft.dateOfEnd).toISOString()
        }

            await meetingsServices.createMeeting(payload)
            alert('Meeting successfully added')
            reset()
            navigate('/meetings')
        } catch(e) {
            alert(e)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className='NewMeeting'>
            <form onSubmit={handleSubmit(submit)}>
                <select {...register('teamId')} required>
                    <option value="" selected disabled>choose team</option>
                    {teams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
                <input type="datetime-local" placeholder='date of start' required {...register('dateOfStart')} />
                <input type="datetime-local" placeholder='date of end' required {...register('dateOfEnd')} />
                <textarea placeholder='enter description' {...register('description')} required></textarea>
                <input placeholder='room name' required {...register('meetingRoom')} />
                <SpinnerButton 
                    buttonText='create new meeting'
                    loadingText='creating new meeting...'
                    isSubmitting={isSubmitting}
                />
            </form>
        </div>
    )
}