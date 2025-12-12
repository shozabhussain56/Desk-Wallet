import { useEffect, useState } from "react";
import AdminService from "../../services/adminService";
import PageInfo from "../../components/utils/pageInfo";
import usePagination from "../../hooks/usePagination";
import Container from "../../components/utils/Container";
import toast, { Toaster } from "react-hot-toast";

function AdminTransactionsManagement() {

    const [data, setData] = useState([]);

    const {
        pageSize, pageNumber, noOfPages,
        onNextClick, onPrevClick, setNoOfPages, setNoOfRecords, getPageInfo
    } = usePagination();

    const getTransactions = async () => {
        await AdminService.getAllTransactions(pageNumber, pageSize, "").then(
            (response) => {
                if (response.data.status === 'SUCCESS') {
                    setData(response.data.response.data)
                    setNoOfPages(response.data.response.totalNoOfPages)
                    setNoOfRecords(response.data.response.totalNoOfRecords)
                    return
                }
            },
            (error) => {
                toast.error("Failed to fetch all transactions: Try again later!")
            }
        )
    }

    useEffect(() => {
        getTransactions();
    }, [pageNumber]);

    const containerStyle = {
        display: 'flex',
        justifyContent: 'center',
        marginTop: '20px'
    };

    const innerStyle = {
        maxWidth: '1000px',
        width: '100%'
    };

    const buttonStyle = {
        backgroundColor: 'black',
        color: 'white',
        border: 'none',
        padding: '8px 15px',
        borderRadius: '8px',
        margin: '0 5px',
        cursor: 'pointer',
        transition: 'background 0.2s'
    };

    const infoBoxStyle = {
        textAlign: 'center',
        padding: '20px',
        background: '#f3f3f3',
        borderRadius: '12px',
        fontSize: '16px',
        color: '#555'
    };

    const tableContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
    };

    return (
        <Container activeNavId={4}>
            <Toaster />
            <div style={containerStyle}>
                <div style={innerStyle}>
                    {data.length === 0 && (
                        <div style={infoBoxStyle}>No transactions found!</div>
                    )}
                    {data.length !== 0 && (
                        <div style={tableContainerStyle}>
                            {data.map(item => (
                                <TransactionCard key={item.transactionId} item={item} buttonStyle={buttonStyle} />
                            ))}
                        </div>
                    )}
                    {data.length !== 0 && (
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <button
                                style={buttonStyle}
                                onClick={onPrevClick}
                            >
                                Previous
                            </button>
                            <PageInfo info={getPageInfo()} />
                            <button
                                style={buttonStyle}
                                onClick={onNextClick}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Container>
    )
}

export default AdminTransactionsManagement;

function TransactionCard({ item }) {

    const cardStyle = {
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        padding: '15px 20px',
        transition: 'transform 0.2s, box-shadow 0.2s'
    };

    const rowStyle = {
        marginBottom: '8px',
        fontSize: '14px'
    };

    const amountStyle = {
        color: item.transactionType === 1 ? 'red' : 'green',
        fontWeight: 'bold'
    };

    return (
        <div
            style={cardStyle}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            }}
        >
            <div style={rowStyle}><strong>ID:</strong> T{String(item.transactionId).padStart(5, '0')}</div>
            <div style={rowStyle}><strong>Email:</strong> {item.userEmail}</div>
            <div style={rowStyle}><strong>Description:</strong> {item.description || "-"}</div>
            <div style={rowStyle}>
                <strong>Amount:</strong> <span style={amountStyle}>{item.transactionType === 1 ? "- " : "+ "}{item.amount}</span>
            </div>
            <div style={rowStyle}><strong>Category:</strong> {item.categoryName}</div>
            <div style={rowStyle}><strong>Date:</strong> {new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' })}</div>
        </div>
    )
}
