import { useNavigate } from "react-router-dom";

function Logo() {
    const navigate = useNavigate();
    return (
        <h1
            className="logo"
            onClick={() => { navigate('/') }}
            style={{
                position: 'absolute',
                top: '-90px', // moves it further up
                left: '50%',
                transform: 'translateX(-50%)',
                margin: 0,
                padding: 0,
                zIndex: 1000
            }}
        >
            <span
                className='logo-img'
                style={{
                    display: 'inline-block',
                    width: '250px',
                    height: '250px',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center'
                }}
            ></span>
        </h1>
    )
}

export default Logo;
