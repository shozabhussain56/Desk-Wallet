import {useRef, useState } from 'react';
import '../../../assets/styles/register.css';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AuthService from '../../../services/auth.service';
import Logo from '../../../components/utils/Logo';

function Register() {

    const navigate = useNavigate();

    const { register: formRegister, handleSubmit, watch, formState } = useForm();
    const password = useRef({});
    password.current = watch('password', "");

    const [response_error, setResponseError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);
        await AuthService.register_req(data.username, data.email, data.password).then(
            (response) => {
                if (response.data.status === "SUCCESS") {
                    setResponseError("");
                    navigate(`/auth/userRegistrationVerfication/${data.email}`);
                } else {
                    setResponseError("Registration failed: Something went wrong!");
                }
            },
            (error) => {
                if (error.response) {
                    const resMessage = error.response.data.response;
                    setResponseError(resMessage);
                } else {
                    setResponseError("Registration failed: Something went wrong!");
                }
            }
        );
        setIsLoading(false);
    }

    return (
        <div className='hero-section'>
            <div className='left-section'></div>
            <div className='right-section'>
                <div className="logo-container"><Logo /></div>
                <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                    <div className="header-row">
                        <Link to="/auth/login" className="login-link">Login</Link>
                        <span className="separator">|</span>
                        <span className="register-link">Register</span>
                    </div>
                    {response_error && <p>{response_error}</p>}
                    <div className='input-box'>
                        <label>Username</label>
                        <input type='text' {...formRegister('username', { required: "Username is required!" })} />
                        {formState.errors.username && <small>{formState.errors.username.message}</small>}
                    </div>
                    <div className='input-box'>
                        <label>Email</label>
                        <input type='text' {...formRegister('email', { required: "Email is required!", pattern: { value:/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g, message:"Invalid email address!" } })} />
                        {formState.errors.email && <small>{formState.errors.email.message}</small>}
                    </div>
                    <div className='input-box'>
                        <label>Password</label>
                        <input type='password' {...formRegister('password', { required: 'Password is required!', minLength: { value:8, message: "Password must have atleast 8 characters" } })} />
                        {formState.errors.password && <small>{formState.errors.password.message}</small>}
                    </div>
                    <div className='input-box'>
                        <label>Confirm Password</label>
                        <input type='password' {...formRegister('cpassword', { required: 'Confirm password is required!', minLength: { value:8, message: "Password must have atleast 8 characters" }, validate: cpass => cpass === password.current || "Passwords do not match!" })} />
                        {formState.errors.cpassword && <small>{formState.errors.cpassword.message}</small>}
                    </div>
                    <div className='input-box'>
                        <input type='submit' value={isLoading ? "Please wait" : 'Register'} className={isLoading ? "button button-fill loading" : "button button-fill"} />
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;
