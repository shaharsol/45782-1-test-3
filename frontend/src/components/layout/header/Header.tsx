import { NavLink } from 'react-router-dom'
import './Header.css'
import logo from '../../../assets/image.png'

export default function Header() {

    return (
        <div className='Header'>
            <div>
                logo
            <img src={logo} />
            </div>
            <nav>
                {/* <a href="/profile">Profile</a> | <a href="/feed">Feed</a> */}
                <NavLink to="/meetings">meetings</NavLink> | <NavLink to="/new-meeting">create meeting</NavLink>

            </nav>
            <div>
                Meetings
            </div>
        </div>
    )
}