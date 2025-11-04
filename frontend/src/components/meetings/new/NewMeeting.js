import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './NewMeeting.css';
import { useForm } from 'react-hook-form';
// import categoriesService from '../../../services/devTeams';
import { useEffect, useState } from 'react';
// import productsService from '../../../services/meetings';
import { useNavigate } from 'react-router-dom';
import devTeamsService from '../../../services/devTeams';
import meetingsService from '../../../services/meetings';
export default function NewProduct() {
    const { register, handleSubmit } = useForm();
    const [devTeams, setDevTeams] = useState([]);
    const navigate = useNavigate();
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
    async function submit(draft) {
        try {
            // console.log(draft.categoryId);
            await meetingsService.create(draft);
            alert('product added successfully');
            navigate('/meetings');
        }
        catch (e) {
            alert(e);
        }
    }
    return (_jsx("div", { className: 'NewMeeting', children: _jsxs("form", { onSubmit: handleSubmit(submit), children: [_jsx("select", { ...register('devTeamId'), children: devTeams.map(({ id, name }) => _jsx("option", { value: id, children: name }, id)) }), _jsx("input", { ...register('description'), placeholder: 'description' }), _jsx("input", { ...register('room'), placeholder: 'room' }), _jsx("input", { type: 'date', ...register('startedAt'), placeholder: 'start' }), _jsx("input", { type: 'date', ...register('endedAt'), placeholder: 'end' }), _jsx("button", { children: "submit" })] }) }));
}
