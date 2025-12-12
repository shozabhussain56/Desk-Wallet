import {useEffect, useState} from 'react';
import '../../../assets/styles/login.css';
import {useForm} from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../../../services/auth.service';
import Logo from '../../../components/utils/Logo';

function Login() {
    const navigate = useNavigate();

    useEffect(() => {
        const user = AuthService.getCurrentUser();
        if (user && user.roles.includes("ROLE_USER")) {
            navigate("/user/dashboard");
        } else if (user && user.roles.includes("ROLE_ADMIN")) {
            navigate("/admin/transactions");
        }
    }, []);

    const {register, handleSubmit, formState} = useForm();
    const [response_error, setResponseError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);        
        await AuthService.login_req(data.email, data.password).then(
            () => {
                setResponseError("");
                setTimeout(() => {
                    const user = AuthService.getCurrentUser();
                    if (user.roles.includes("ROLE_USER")) navigate("/user/dashboard");
                    else if (user.roles.includes("ROLE_ADMIN")) navigate("/admin/transactions");
                }, 5000);
                localStorage.setItem("message", JSON.stringify({ status: "SUCCESS", text: "Login successful!" }));
            },
            (error) => {
                const resMessage =(error.response && error.response.data && error.response.data.message) || error.message || error.toString();
                if (resMessage === "Bad credentials") setResponseError("Invalid email or password!");
                else setResponseError("Something went wrong: Try again later!");
            }
        );
        setIsLoading(false);
    };

    return (
        <section className="hero-section">
            <div className="left-section"></div>
            <div className="right-section">
                <div className="logo-container">
                    <Logo/>
                </div>
                <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="header-row">
                        <a href="#" onClick={() => window.location.reload()} className="login-link">Login</a>
                        <span className="separator">|</span>
                        <Link to='/auth/register' className='register-link'>Register</Link>
                    </div>
                    {response_error && <p>{response_error}</p>}
                    <div className='input-box'>
                        <label>Email</label>
                        <input 
                            type='text'
                            {...register('email', {
                                required: "Email is required!",
                                pattern: {value:/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g, message:"Invalid email address!"}
                            })}
                        />
                        {formState.errors.email && <small>{formState.errors.email.message}</small>}
                    </div>
                    <div className='input-box'>
                        <label>Password</label>
                        <input 
                            type='password'
                            {...register('password', { required: 'Password is required!' })}
                        />
                        {formState.errors.password && <small>{formState.errors.password.message}</small>}
                    </div>
                    <div className='input-box'>
                        <input 
                            type='submit' 
                            value={isLoading ? "Logging in..." : 'Login'}
                            className={isLoading ? "button button-fill loading" : "button button-fill"}
                        />
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Login;
