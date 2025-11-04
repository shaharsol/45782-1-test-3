import { useNavigate } from 'react-router-dom';
import './Header.css';

export default function Header() {


    const navigate = useNavigate()

    return (
        <div className='Header'>
            <div>Let's Meet</div>
            <button onClick={() => navigate('/meetings')}>Home</button>
            <button onClick={() => navigate('/new-meeting')}>Schedule a meeting</button>
        </div>
    );
}