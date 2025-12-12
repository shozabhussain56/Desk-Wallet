import { useEffect, useState } from "react";
import AdminService from "../../services/adminService";
import usePagination from "../../hooks/usePagination";
import PageInfo from "../../components/utils/pageInfo";
import Info from "../../components/utils/Info";
import Container from "../../components/utils/Container";
import toast, { Toaster } from "react-hot-toast";

function AdminUsersManagement() {
    const [data, setData] = useState([]);
    const [isFetching, setIsFetching] = useState(true);

    const {
        pageSize, pageNumber, noOfPages,
        onNextClick, onPrevClick, setNoOfPages, setNoOfRecords, getPageInfo
    } = usePagination();

    const getUsers = async () => {
        try {
            const response = await AdminService.getAllUsers(pageNumber, pageSize, '');
            if (response.data.status === 'SUCCESS') {
                setData(response.data.response.data);
                setNoOfPages(response.data.response.totalNoOfPages);
                setNoOfRecords(response.data.response.totalNoOfRecords);
            } else {
                toast.error("Failed to fetch users!");
            }
        } catch {
            toast.error("Failed to fetch users!");
        } finally {
            setIsFetching(false);
        }
    };

    const disableOrEnable = async (userId) => {
        try {
            const response = await AdminService.disableOrEnableUser(userId);
            if (response.data.status === 'SUCCESS') {
                toast.success("User updated successfully!");
                getUsers();
            } else {
                toast.error("Failed to update user!");
            }
        } catch {
            toast.error("Failed to update user!");
        }
    };

    useEffect(() => {
        getUsers();
    }, [pageNumber]);

    return (
        <Container activeNavId={5}>
            <Toaster />
            {isFetching ? (
                <div style={{ textAlign: 'center', marginTop: '40px' }}>Loading...</div>
            ) : (
                <div style={tableCard}>
                    <h2 style={tableTitle}>Users Management</h2>
                    {data.length === 0 ? (
                        <Info text="No users found!" />
                    ) : (
                        <>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={tableStyle}>
                                    <thead style={theadStyle}>
                                        <tr>
                                            <th>User ID</th>
                                            <th>Username</th>
                                            <th>Email</th>
                                            <th>Total Expense (Rs.)</th>
                                            <th>Total Income (Rs.)</th>
                                            <th>No. Transactions</th>
                                            <th>Status</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((item) => (
                                            <tr key={item.id} style={trStyle}>
                                                <td>{"U" + String(item.id).padStart(5, '0')}</td>
                                                <td>{item.username}</td>
                                                <td>{item.email}</td>
                                                <td>Rs. {item.expense || 0}</td>
                                                <td>Rs. {item.income || 0}</td>
                                                <td>{item.noOfTransactions || 0}</td>
                                                <td style={{ color: item.enabled ? '#6aa412' : '#ff0000' }}>
                                                    {item.enabled ? 'Enabled' : 'Disabled'}
                                                </td>
                                                <td>
                                                    <button
                                                        onClick={() => disableOrEnable(item.id)}
                                                        style={item.enabled ? actionBtnRed : actionBtnGreen}
                                                    >
                                                        {item.enabled ? 'Disable' : 'Enable'}
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ marginTop: '20px' }}>
                                <PageInfo
                                    info={getPageInfo()}
                                    onPrevClick={onPrevClick}
                                    onNextClick={onNextClick}
                                    pageNumber={pageNumber}
                                    noOfPages={noOfPages}
                                />
                            </div>
                        </>
                    )}
                </div>
            )}
        </Container>
    );
}

export default AdminUsersManagement;

// --- Styles ---
const tableCard = {
    maxWidth: '95%',
    margin: '30px auto',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
    backgroundColor: '#fff'
};

const tableTitle = {
    textAlign: 'center',
    fontSize: '20px',
    fontWeight: 700,
    marginBottom: '15px',
    color: '#1f2937'
};

const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse'
};

const theadStyle = {
    backgroundColor: '#f8f9fa'
};

const trStyle = {
    transition: 'background 0.2s',
    cursor: 'default'
};

const actionBtnRed = {
    padding: '6px 12px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
};

const actionBtnGreen = {
    padding: '6px 12px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
};
