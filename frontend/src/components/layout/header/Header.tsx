import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
    return (
        <div className='Header'>
            <div><Link to={"/meetings"}>meetings</Link>| <Link to={"/new-meeting"}>new meeting</Link></div>
        </div>
    );
}