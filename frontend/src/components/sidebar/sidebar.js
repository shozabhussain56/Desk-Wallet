import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../../services/auth.service';
import '../../assets/styles/sidebar.css'
import SideBarLinks from './sideBarLinks';
import { useState, useEffect } from 'react';
import AuthVerify from '../../services/auth.verify';
import Logo from '../utils/SidebarLogo';
import user from '../../assets/images/user.png';
import useProfileImage from '../../hooks/useProfileImage';


function Sidebar({ activeNavId }) {

    const [isSideBarOpen, setIsSideBarOpen] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [profileImg] = useProfileImage();
    const navigate = useNavigate();

    useEffect(() => {
        const currentUser = AuthService.getCurrentUser();
        if (currentUser) {
            setUsername(currentUser.username);
            setEmail(currentUser.email);
        }
    }, []);

    const logout = () => {
        AuthService.logout_req();
        navigate('/');
        window.location.reload();
    }

    return (
        <div className={(isSideBarOpen) ? "side-bar open" : "side-bar"}>
            <div style={{ padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Logo/>
                <span onClick={() => setIsSideBarOpen(false)} className='mobile'>
                    <i className="fa fa-times" aria-hidden='true'></i>
                </span>
                <span onClick={() => setIsSideBarOpen(true)} className='mobile menu'>
                    <i className="fa fa-bars" aria-hidden='true'></i>
                </span>
            </div>

            <ul>
                {
                    SideBarLinks
                        .filter(link => AuthService.getCurrentUser() && AuthService.getCurrentUser().roles.includes(link.role))
                        .map((link) => {
                            return (
                                <Link key={link.id} className='nav-link' to={link.to}>
                                    <li className={activeNavId === link.id ? "active" : ""}>
                                        <i className={link.icon} aria-hidden='true'></i>
                                        {link.name}
                                    </li>
                                </Link>
                            );
                        })
                }
                <span onClick={logout}>
                    <Link className='nav-link'>
                        <li>
                            <i className="fa fa-sign-out" aria-hidden="true"></i>
                            Log out
                        </li>
                    </Link>
                </span>
            </ul>

            <div className="sidebar-profile" style={{ marginTop: '150px', padding: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '5px' }}>
                <div className="profile-img">
                    <img src={profileImg || user} width={50} height={50} alt='user' />
                </div>
                <p style={{ margin: 0, fontWeight: 'bold' }}>{username}</p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>{email}</p>
            </div>

            <AuthVerify logOut={logout}/>
        </div>
    )
}

export default Sidebar;
