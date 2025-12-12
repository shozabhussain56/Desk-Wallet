import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AuthService from '../../../services/auth.service';

const UserRegistrationVerfication = () => {
    const navigate = useNavigate();
    const { email } = useParams(); 
    const { register, handleSubmit, formState } = useForm();

    const [response_error, setResponseError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSending, setIsSending] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);        
        await AuthService.verifyRegistrationVerificationCode(data.code).then(
            (response) => {
                if (response.data.status === "SUCCESS") {
                    setResponseError("");
                    navigate('/auth/success-registration');
                } else {
                    setResponseError("Verification failed!");
                }
            },
            (error) => {
                if (error.response) {
                    setResponseError(error.response.data.response || "Verification failed!");
                } else {
                    setResponseError("Verification failed!");
                }
            }
        );
        setIsLoading(false);
    }

    const resendCode = async () => {
        setIsSending(true);
        await AuthService.resendRegistrationVerificationCode(email).then(
            (response) => setResponseError(""),
            (error) => setResponseError("Cannot resend code!")
        );
        setIsSending(false);
    }

    const containerStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#f5f7fa',
        padding: '20px'
    };

    const cardStyle = {
        background: '#fff',
        padding: '30px 40px',
        borderRadius: '15px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '450px',
        textAlign: 'center'
    };

    const inputStyle = {
        width: '100%',
        padding: '12px 15px',
        marginBottom: '15px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        fontSize: '14px'
    };

    const buttonStyle = {
        width: '100%',
        padding: '12px 0',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: 'black',
        color: '#fff',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background 0.2s'
    };

    const msgStyle = {
        fontSize: '14px',
        marginBottom: '10px',
        color: '#555'
    };

    const inlineLinkStyle = {
        cursor: 'pointer',
        color: '#007bff',
        textDecoration: 'underline'
    };

    const errorStyle = {
        color: 'red',
        marginBottom: '10px'
    };

    const highlightStyle = {
        fontWeight: 600,
        color: 'green'
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h2 style={{ marginBottom: '20px' }}>Verify your email</h2>

                {isSending ? 
                    <div style={msgStyle}>Sending email to <span style={highlightStyle}>{email}</span>...</div> :
                    (response_error === "" ? 
                        <div style={msgStyle}>The verification code has been sent to <span style={highlightStyle}>{email}</span>.</div>
                        : <div style={errorStyle}>{response_error}</div>
                    )
                }

                <form onSubmit={handleSubmit(onSubmit)}>
                    <input 
                        type="text"
                        placeholder="Enter verification code"
                        {...register('code', { required: "Code is required!" })}
                        style={inputStyle}
                    />
                    {formState.errors.code && <small style={errorStyle}>{formState.errors.code.message}</small>}

                    <div style={{ ...msgStyle, fontStyle: 'italic' }}>
                        Please note that the verification code will expire within 15 minutes!
                    </div>

                    <button type="submit" style={buttonStyle}>
                        {isLoading ? "Verifying..." : "Verify"}
                    </button>
                </form>

                <div style={{ ...msgStyle, marginTop: '15px' }}>
                    Having problems? <span style={inlineLinkStyle} onClick={resendCode}>{isSending ? "Sending..." : "Resend code"}</span>
                </div>
            </div>
        </div>
    );
};

export default UserRegistrationVerfication;
