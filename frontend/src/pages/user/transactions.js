import { useEffect, useState } from 'react';
import UserService from '../../services/userService';
import AuthService from '../../services/auth.service';
import usePagination from '../../hooks/usePagination';
import PageInfo from '../../components/utils/pageInfo';
import TransactionList from '../../components/userTransactions/transactionList.js';
import { useLocation } from 'react-router-dom';
import Info from '../../components/utils/Info.js';
import Container from '../../components/utils/Container.js';
import toast, { Toaster } from 'react-hot-toast';

function Transactions() {
    const [userTransactions, setUserTransactions] = useState([]);
    const [transactionType, setTransactionType] = useState('');
    const location = useLocation();

    const {
        pageSize, pageNumber, noOfPages, sortField, sortDirec, searchKey,
        onNextClick, onPrevClick, setNoOfPages, setNoOfRecords, getPageInfo
    } = usePagination('date');

    const getTransactions = async () => {
        await UserService.get_transactions(
            AuthService.getCurrentUser().email,
            pageNumber,
            pageSize,
            searchKey,
            sortField,
            sortDirec,
            transactionType
        ).then(
            (response) => {
                if (response.data.status === "SUCCESS") {
                    setUserTransactions(response.data.response.data);
                    setNoOfPages(response.data.response.totalNoOfPages);
                    setNoOfRecords(response.data.response.totalNoOfRecords);
                }
            },
            () => toast.error("Failed to fetch transactions: Try again later!")
        );
    };

    useEffect(() => {
        getTransactions();
    }, [pageNumber, transactionType, sortDirec, sortField]);

    useEffect(() => {
        if (location.state) toast.success(location.state.text);
        location.state = null;
    }, []);

    return (
        <Container activeNavId={1}>
            <Toaster />

            <div
                className='utils'
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    backgroundColor: '#fff',
                    padding: '10px',
                    borderRadius: '5px',
                    marginBottom: '15px'
                }}
            >
                <Filter setTransactionType={(val) => setTransactionType(val)} />

                <div
                    className='page'
                    style={{
                        display: 'flex',
                        gap: '10px',
                        flexWrap: 'wrap',
                        alignItems: 'center'
                    }}
                >
                    <PageInfo
                        info={getPageInfo()}
                        onPrevClick={onPrevClick}
                        onNextClick={onNextClick}
                        pageNumber={pageNumber}
                        noOfPages={noOfPages}
                        style={{ color: '#000' }}
                    />
                </div>
            </div>

            {userTransactions.length === 0 ? (
                <Info text={"No transactions found!"} />
            ) : (
                <TransactionList
                    list={userTransactions}
                    boxStyle={{ backgroundColor: '#fff', color: '#000' }}
                    buttonStyle={buttonStyle}
                    handleButtonHover={handleButtonHover}
                    handleButtonLeave={handleButtonLeave}
                />
            )}
        </Container>
    );
}

export default Transactions;

// FILTER
function Filter({ setTransactionType }) {
    return (
        <select
            onChange={(e) => setTransactionType(e.target.value)}
            style={{
                margin: '0 15px 0 0',
                backgroundColor: '#fff',
                color: '#000',
                border: '1px solid #000',
                padding: '6px 10px',
                borderRadius: '3px'
            }}
        >
            <option value="">All</option>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
        </select>
    );
}

// BUTTON STYLE
const buttonStyle = {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '3px',
    cursor: 'pointer',
    transition: 'all 0.2s'
};

const handleButtonHover = (e) => {
    e.target.style.backgroundColor = '#fff';
    e.target.style.color = '#000';
};

const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = '#000';
    e.target.style.color = '#fff';
};
