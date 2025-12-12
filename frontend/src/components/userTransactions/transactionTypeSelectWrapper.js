function TransactionTypeSelectWrapper({ transactionTypes, setTransactionType, activeTransactionType }) {
  const containerStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    width: '100%'
  };

  const buttonStyle = (isActive) => ({
    flex: 1,
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid black',
    cursor: 'pointer',
    textAlign: 'center',
    backgroundColor: isActive ? 'black' : 'white',
    color: isActive ? 'white' : 'black',
    fontWeight: isActive ? '600' : '400',
    transition: 'all 0.2s'
  });

  const handleHover = (e) => {
    if (e.target.style.backgroundColor !== 'black') {
      e.target.style.backgroundColor = '#f0f0f0';
    }
  };

  const handleLeave = (e) => {
    if (e.target.style.backgroundColor !== 'black') {
      e.target.style.backgroundColor = 'white';
    }
  };

  return (
    <div style={containerStyle}>
      {transactionTypes.map((type) => (
        <div
          key={type.id}
          style={buttonStyle(activeTransactionType === type.id)}
          onClick={() => setTransactionType(type.id)}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          {type.name}
        </div>
      ))}
    </div>
  );
}

export default TransactionTypeSelectWrapper;
