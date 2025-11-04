import { MeetingDraft } from '../../../models/MeetingDraft';
import { useForm } from 'react-hook-form';
import './NewMeeting.css';
import { useEffect, useState } from 'react';
import GroupService from '../../../services/groups'
import { DevelopmentGroup } from '../../../models/DevGroup';
import MeetingsService from '../../../services/meetings'

export default function NewMeeting() {

    const [groups, setGroups] = useState<DevelopmentGroup[]>([]);


    const { register, handleSubmit, reset } = useForm<MeetingDraft>()


    useEffect(() => {
        (async () => {
            try {
                const groups = await GroupService.getDevGroups()
                setGroups(groups)

            } catch (e) {
                alert('something happend, please try again')
                console.error(e)
            }
        })()
    }, [])

    async function submit(draft: MeetingDraft) {
        try {
            await MeetingsService.createMeeting(draft)
            reset()
            alert('Meeting created successfully')
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (e: any) {
            if (e.response && e.response.status === 400) {
                alert(e.response.data.error)
            } else {
                console.error(e)
                alert('Something went wrong, please try again')
            }
        }
    }



    return (
        <>
            <div className='NewMeeting'>
                <form onSubmit={handleSubmit(submit)}>

                    <input placeholder="Meeting's Name..." {...register('name', {
                        required: 'Meeting name is required'
                    })}></input>

                    <input type="datetime-local" placeholder="Starting On..." {...register('startDate', {
                        required: 'Start date is required'
                    })}></input>

                    <input type="datetime-local" placeholder="Ending On..." {...register('endDate', {
                        required: 'End date is required'
                    })}></input>

                    <textarea placeholder="Description..." {...register('description', {
                        required: 'Description is required'
                    })}>
                    </textarea>

                    <select
                        {...register('devGroupId', {
                            required: 'Group is required'
                        })}
                    >
                        <option value="">Select a group...</option>
                        {groups.map(({ id, name }) => (
                            <option key={id} value={id}>
                                {name}
                            </option>
                        ))}
                    </select>
                    <input placeholder="Room Name..." {...register('room', {
                        required: 'Room name is required'
                    })}></input>

                    <button>Create Meeting</button>
                </form >


            </div>
        </>
    );
}