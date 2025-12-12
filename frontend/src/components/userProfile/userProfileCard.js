import React from 'react';
import user from '../../assets/images/user.png';
import useProfileImage from '../../hooks/useProfileImage';

function ProfileCard({ username }) {
    const [profileImg, , uploadProfileImage, removeProfileImage] = useProfileImage();
    const fileInputRef = React.useRef(null);

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0];
        const maxSize = 10 * 1024 * 1024;
        if (selectedFile && selectedFile.size > maxSize) return;
        await uploadProfileImage(selectedFile);
    }

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    }

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            width: '100%',
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
                width: '50%',
                maxWidth: '350px',
                padding: '30px 20px',
                fontFamily: 'Inter, sans-serif',
                color: '#111827',
            }}>
                <div style={{
                    position: 'relative',
                    width: '140px',
                    height: '140px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                    cursor: 'pointer',
                    transition: 'transform 0.3s',
                }}
                    onClick={triggerFileInput}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <img
                        src={profileImg || user}
                        alt="user"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: '50%',
                            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))',
                        }}
                    />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(0,0,0,0.4)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '6px',
                        opacity: 0,
                        borderRadius: '50%',
                        transition: 'opacity 0.3s',
                    }}
                        className="profile-action-overlay"
                    >
                        {profileImg && (
                            <label
                                onClick={(e) => { e.stopPropagation(); removeProfileImage(); }}
                                style={{
                                    fontSize: '12px',
                                    color: '#fff',
                                    textDecoration: 'underline',
                                    cursor: 'pointer',
                                }}
                            >
                                Remove
                            </label>
                        )}
                        <label style={{
                            fontSize: '12px',
                            color: '#fff',
                            textDecoration: 'underline',
                            cursor: 'pointer',
                        }}>
                            Change
                        </label>
                    </div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        accept=".jpg, .jpeg, .png"
                        style={{ display: 'none' }}
                    />
                </div>

                <h2 style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    margin: 0,
                    textAlign: 'center',
                    letterSpacing: '0.5px',
                    color: '#1f2937',
                }}>{username}</h2>

                <style>
                    {`
                        .profile-action-overlay:hover {
                            opacity: 1;
                        }
                    `}
                </style>
            </div>
        </div>
    );
}

export default ProfileCard;
