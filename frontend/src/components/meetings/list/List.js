import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import './List.css';
import meetingsService from '../../../services/meetings';
import devTeamsService from '../../../services/devTeams';
// import { Product } from '../../../models/Meeting';
// import {useForm} from 'react-hook-form';
export default function List() {
    // interface MaxPrice{
    //     maxPrice:number;
    // }
    const [devTeams, setDevTeams] = useState([]);
    const [selectedDevTeamId, setSelectedDevTeamId] = useState('');
    const [meetings, setMeetings] = useState([]);
    // const {register, handleSubmit, reset}= useForm<MaxPrice>();
    //categories effect
    useEffect(() => {
        (async () => {
            try {
                const devTeams = await devTeamsService.getAll();
                setDevTeams(devTeams);
            }
            catch (e) {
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
                }
                catch (e) {
                    alert(e);
                }
            })();
        }
    }, [selectedDevTeamId]);
    function devTeamChange(event) {
        setSelectedDevTeamId(event.currentTarget.value);
    }
    // function filterMaxPrice(draft:MaxPrice){
    //     reset();
    // }
    return (_jsx("div", { className: 'List', children: _jsxs("div", { children: [_jsx("select", { onChange: devTeamChange, children: devTeams.map(({ id, name }) => _jsx("option", { value: id, children: name }, id)) }), _jsx("ul", { children: meetings.map(({ description, room, startedAt, endedAt, id }) => {
                        // Convert to readable format
                        const startDate = new Date(startedAt).toLocaleString();
                        const endDate = new Date(endedAt).toLocaleString();
                        return (_jsxs("li", { children: [description, ", ", room, ", ", startDate, " - ", endDate] }, id));
                    }) })] }) }));
}
