import { useEffect, useState } from 'react';
import UserService from '../../services/userService';
import { Link, useLocation } from 'react-router-dom';
import Info from '../../components/utils/Info.js';
import Container from '../../components/utils/Container.js';
import toast, { Toaster } from 'react-hot-toast';

function SavedTransactions() {
    const [userTransactions, setUserTransactions] = useState([]);
    const location = useLocation();

    const getTransactions = async () => {
        try {
            const response = await UserService.getSavedTransactions();
            if (response.data.status === "SUCCESS") setUserTransactions(response.data.response);
        } catch {
            toast.error("Failed to fetch all transactions: Try again later!");
        }
    };

    const saveTransaction = async (id) => {
        try {
            const response = await UserService.addSavedTransaction(id);
            toast.success(response.data.response);
            getTransactions();
        } catch {
            toast.error("Failed to save transaction: Try again later!");
        }
    };

    const skipTransaction = async (id) => {
        try {
            const response = await UserService.skipSavedTransaction(id);
            toast.success(response.data.response);
            getTransactions();
        } catch {
            toast.error("Failed to skip transaction: Try again later!");
        }
    };

    useEffect(() => { getTransactions(); }, []);
    useEffect(() => {
        location.state && toast.success(location.state.text);
        location.state = null;
    }, []);

    return (
        <Container activeNavId={11}>
            <Toaster />
            <div style={headerStyle}>
                <h2>Saved Transactions</h2>
                <Link to="/user/savedTransactions/new">
                    <button style={addBtnStyle}>+ Add New</button>
                </Link>
            </div>

            {userTransactions.length === 0 ? <Info text="No transactions found!" /> :
                <div style={tableWrapper}>
                    <table style={tableStyle}>
                        <thead>
                            <tr>
                                <th style={{ width: '20%', color: 'black' }}>Category</th>
                                <th style={{ width: '25%', color: 'black' }}>Description</th>
                                <th style={{ width: '15%', color: 'black' }}>Amount</th>
                                <th style={{ width: '15%', color: 'black' }}>Frequency</th>
                                <th style={{ width: '15%', color: 'black' }}>Due Info</th>
                                <th style={{ width: '10%', color: 'black' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userTransactions.map((t, idx) => (
                                <tr key={t.planId} style={idx % 2 === 0 ? rowEven : rowOdd}>
                                    <td>{t.categoryName}</td>
                                    <td>{t.description}</td>
                                    <td style={{ color: t.transactionType === 1 ? '#FF4C4C' : '#28A745', fontWeight: 600 }}>
                                        {t.transactionType === 1 ? '- ' : '+ '} Rs. {t.amount}
                                    </td>
                                    <td>{t.frequency}</td>
                                    <td>
                                        <span style={badgeStyle(t.dueInformation)}>
                                            {t.dueInformation}
                                        </span>
                                    </td>
                                    <td style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
                                        <button style={actionBtn('#28A745')} onClick={() => saveTransaction(t.planId)}>Confirm</button>
                                        <button style={actionBtn('#FF4C4C')} onClick={() => skipTransaction(t.planId)}>Skip</button>
                                        <Link to={`/user/editSavedTransaction/${t.planId}`}>
                                            <button style={actionBtn('#555')}>Edit</button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            }
        </Container>
    )
}

export default SavedTransactions;

// --- Styles ---
const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
};

const addBtnStyle = {
    padding: '8px 16px',
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600'
};

const tableWrapper = {
    overflowX: 'auto',
    padding: '10px',
    backgroundColor: '#f9f9f9',
    borderRadius: '12px',
    maxWidth: '95%',
    margin: '0 auto'
};

const tableStyle = {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: '0 8px',
    fontFamily: 'Arial, sans-serif'
};

const rowEven = {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease'
};

const rowOdd = {
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease'
};

const badgeStyle = (status) => ({
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    color: '#fff',
    backgroundColor: status.includes('overdue') ? '#FF4C4C' : status.includes('Today') ? '#FFC107' : '#28A745'
});

const actionBtn = (bgColor) => ({
    padding: '4px 8px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: bgColor,
    color: '#fff',
    fontSize: '12px',
    fontWeight: '600'
});
