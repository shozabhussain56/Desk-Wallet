import { memo } from "react";

const PageInfo = memo(({ info, onPrevClick, onNextClick, pageNumber, noOfPages }) => {

    const buttonStyle = {
        backgroundColor: '#fff',
        color: '#000',
        border: '1px solid #000',
        padding: '6px 10px',
        borderRadius: '3px',
        cursor: 'pointer',
        transition: 'all 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '5px'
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
        <div className="page-info" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#000' }}>
            <span>{info}</span>
            <button 
                onClick={onPrevClick} 
                disabled={pageNumber === 0}
                style={buttonStyle} 
                onMouseEnter={handleHover} 
                onMouseLeave={handleLeave}
            >
                <i className='fa fa-caret-left' aria-hidden='true'></i>
            </button>
            <button 
                onClick={onNextClick} 
                disabled={pageNumber + 1 === noOfPages}
                style={buttonStyle} 
                onMouseEnter={handleHover} 
                onMouseLeave={handleLeave}
            >
                <i className='fa fa-caret-right' aria-hidden='true'></i>
            </button>
        </div>
    )
})

export default PageInfo;
