import { Link } from 'react-router-dom'
import '../assets/styles/welcome.css'
import Logo from '../components/utils/Logo'

function Welcome() {
    return (
        <section className="hero-section">
            <div className="left-section"></div>
            <div className="right-section">
                <div className="logo-container">
                    <Logo/>
                </div>
                <div className="content-container">
                    <h2>Welcome to DeskWallet!</h2>
                    <div>
                        <Link to='/auth/login'><button>Log in</button></Link>
                        <Link to='/auth/register'><button>Create Account</button></Link>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Welcome
