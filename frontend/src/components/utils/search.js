import { memo } from "react";

const Search = memo(({ onChange, placeholder }) => {
    const inputStyle = {
        backgroundColor: '#fff',
        color: '#000',
        border: '1px solid #000',
        padding: '6px 10px',
        borderRadius: '3px',
        transition: 'all 0.2s',
        outline: 'none',
    };

    const handleHover = (e) => {
        e.target.style.backgroundColor = '#000';
        e.target.style.color = '#fff';
    };

    const handleLeave = (e) => {
        e.target.style.backgroundColor = '#fff';
        e.target.style.color = '#000';
    };

    return (
        <input
            type='text'
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
            style={inputStyle}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
        />
    )
});

export default Search;
