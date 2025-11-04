import { MeetingDraft } from '../../../models/MeetingDraft';
import './NewMeeting.css';
import { useForm } from 'react-hook-form';
// import categoriesService from '../../../services/devTeams';
import { useEffect, useState } from 'react';
import { DevTeam } from '../../../models/DevTeam';
// import productsService from '../../../services/meetings';
import { useNavigate } from 'react-router-dom';
import devTeamsService from '../../../services/devTeams';
import meetingsService from '../../../services/meetings';


export default function NewProduct() {
    const { register, handleSubmit} = useForm<MeetingDraft>();
    const [devTeams, setDevTeams] = useState<DevTeam[]>([]);
    const navigate= useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const devTeams = await devTeamsService.getAll();
                setDevTeams(devTeams);
            } catch (e) {
                alert(e);
            }
        })();
    }, []);

    async function submit(draft: MeetingDraft) {
        try {
            // console.log(draft.categoryId);
             await meetingsService.create(draft);
            alert('product added successfully');
                            navigate('/meetings');

        } catch (e) {
            alert(e);
        }
    }

    return (
        <div className='NewMeeting'>

            <form onSubmit={handleSubmit(submit)}>
                <select {...register('devTeamId')}>
                    {devTeams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
                <input {...register('description')} placeholder='description'/>
                <input {...register('room')} placeholder='room'/>
                <input type='date' {...register('startedAt')} placeholder='start'/>
                 <input type='date' {...register('endedAt')} placeholder='end'/>

                <button>submit</button>

            </form>

        </div>
    );
}