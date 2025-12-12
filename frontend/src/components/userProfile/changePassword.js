import {useForm} from 'react-hook-form';
import { useRef, useState } from 'react';
import UserService from '../../services/userService';
import toast from 'react-hot-toast';

function ChangePassword({email}) {
    const {register, handleSubmit, watch, reset, formState} = useForm();
    const password = useRef({});
    password.current = watch('newPassword', "");
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = async (data) => {
        setIsLoading(true);     
        await UserService.settingsResetPassword(email, data.currentPassword, data.newPassword).then(
            (response) => {
                if (response.data.status === "SUCCESS"){
                    toast.success(response.data.response)
                    reset({currentPassword: "", newPassword: "", cpassword: ""})
                    return
                }
            },
            (error) => {
                error.response ? 
                    toast.error(error.response.data.response)
                : 
                    toast.error("Failed to change password: Try again later!")
            }
        );
        setIsLoading(false);
    }

    return (
        <div style={{
            width: '100%',
            minheight: '100vh',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            backgroundColor: '#fff',
            fontFamily: 'Inter, sans-serif',
            paddingTop: '50px',
            boxSizing: 'border-box',   
        }}>
            <form 
                onSubmit={handleSubmit(onSubmit)}
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                }}
            >
                <h2 style={{
                    fontSize: '32px',
                    fontWeight: '700',
                    marginBottom: '10px',
                    textAlign: 'center',
                    color: '#111827',
                }}>Change Password</h2>

                <div style={{display: 'flex', flexDirection: 'column'}}>
                    <input 
                        type='password'
                        placeholder='Current Password'
                        {...register('currentPassword', {
                            required: 'Current password is required!',
                            minLength: {value:8, message: "Password must have at least 8 characters"}
                        })}
                        style={{
                            width: '100%',
                            padding: '14px 18px',
                            borderRadius: '0px',
                            border: '1px solid #d1d5db',
                            outline: 'none',
                            fontSize: '16px',
                            transition: 'all 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = '#000'}
                        onBlur={e => e.target.style.borderColor = '#d1d5db'}
                    />
                    {formState.errors.currentPassword && <small style={{color:'#ef4444'}}>{formState.errors.currentPassword.message}</small>}
                </div>

                <div style={{display: 'flex', flexDirection: 'column'}}>
                    <input 
                        type='password'
                        placeholder='New Password'
                        {...register('newPassword', {
                            required: 'Password is required!',
                            minLength: {value:8, message: "Password must have at least 8 characters"}
                        })}
                        style={{
                            width: '100%',
                            padding: '14px 18px',
                            borderRadius: '0px',
                            border: '1px solid #d1d5db',
                            outline: 'none',
                            fontSize: '16px',
                            transition: 'all 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = '#000'}
                        onBlur={e => e.target.style.borderColor = '#d1d5db'}
                    />
                    {formState.errors.newPassword && <small style={{color:'#ef4444'}}>{formState.errors.newPassword.message}</small>}
                </div>

                <div style={{display: 'flex', flexDirection: 'column'}}>
                    <input 
                        type='password'
                        placeholder='Confirm Password'
                        {...register('cpassword', {
                            required: 'Confirm password is required!',
                            minLength: {value:8, message: "Password must have at least 8 characters"},
                            validate: cpass => cpass === password.current || "Passwords do not match!"
                        })}
                        style={{
                            width: '100%',
                            padding: '14px 18px',
                            borderRadius: '0px',
                            border: '1px solid #d1d5db',
                            outline: 'none',
                            fontSize: '16px',
                            transition: 'all 0.2s',
                        }}
                        onFocus={e => e.target.style.borderColor = '#000'}
                        onBlur={e => e.target.style.borderColor = '#d1d5db'}
                    />
                    {formState.errors.cpassword && <small style={{color:'#ef4444'}}>{formState.errors.cpassword.message}</small>}
                </div>

                <button 
                    type='submit'
                    disabled={isLoading}
                    style={{
                        padding: '14px 0',
                        borderRadius: '0px',
                        border: '1px solid #000',
                        fontWeight: '600',
                        fontSize: '16px',
                        cursor: 'pointer',
                        backgroundColor: '#fff',
                        color: '#000',
                        transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => {
                        e.target.style.backgroundColor = '#000';
                        e.target.style.color = '#fff';
                    }}
                    onMouseLeave={e => {
                        e.target.style.backgroundColor = '#fff';
                        e.target.style.color = '#000';
                    }}
                >
                    {isLoading ? 'Updating...' : 'Update Password'}
                </button>
            </form>
        </div>
    )
}

export default ChangePassword;
