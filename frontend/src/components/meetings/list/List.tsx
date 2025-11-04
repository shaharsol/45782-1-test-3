import { ChangeEvent, useEffect, useState } from 'react';
import './List.css';
// import { Category } from '../../../models/DevTeam';
// import categoriesService from '../../../services/devTeams';
// import productsService from '../../../services/meetings';
import { DevTeam } from '../../../models/DevTeam';
import { Meeting } from '../../../models/Meeting';
import meetingsService from '../../../services/meetings';
import devTeamsService from '../../../services/devTeams';
// import { Product } from '../../../models/Meeting';
// import {useForm} from 'react-hook-form';


export default function List() {

    // interface MaxPrice{
    //     maxPrice:number;
    // }

    const [devTeams, setDevTeams] = useState<DevTeam[]>([]);
    const [selectedDevTeamId, setSelectedDevTeamId] = useState<string>('');
    const [meetings, setMeetings] = useState<Meeting[]>([]);
    // const {register, handleSubmit, reset}= useForm<MaxPrice>();
    //categories effect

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

    //products effect
    useEffect(() => {
        if (selectedDevTeamId) {

            (async () => {
                try {
                    const meetings = await meetingsService.getByDevTeamId(selectedDevTeamId);
                    setMeetings(meetings);
                } catch (e) {
                    alert(e);
                }
            })();
        }
    }, [selectedDevTeamId]);

    function devTeamChange(event: ChangeEvent<HTMLSelectElement>) {

        setSelectedDevTeamId(event.currentTarget.value);
    }

    // function filterMaxPrice(draft:MaxPrice){
    //     reset();
    // }

    return (
        <div className='List'>
            <div>
                <select onChange={devTeamChange}>
                    {devTeams.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                </select>
                {/* <form onSubmit={handleSubmit(filterMaxPrice)}>
                    <input placeholder='max price' {...register('maxPrice')}/>
                    <button>filter</button>
                </form> */}
                <ul>
                    {meetings.map(({ description, room, startedAt, endedAt, id }) => {
                        // Convert to readable format
                        const startDate = new Date(startedAt).toLocaleString();
                        const endDate = new Date(endedAt).toLocaleString();

                        return (
                            <li key={id}>
                                {description}, {room}, {startDate} - {endDate}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}


