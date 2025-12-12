import AdminService from "../../services/adminService";
import useCategories from "../../hooks/useCategories";
import { useNavigate } from "react-router-dom";
import Info from "../../components/utils/Info";
import Container from "../../components/utils/Container";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast/headless";

function AdminCategoriesManagement() {
    const navigate = useNavigate();
    const [data] = useCategories([]);

    const disableOrEnable = async (categoryId) => {
        try {
            const response = await AdminService.disableOrEnableCategory(categoryId);
            if (response.data.status === "SUCCESS") {
                toast.success("Category updated successfully!");
                window.location.reload();
            }
        } catch {
            toast.error("Failed to update category: Try again later!");
        }
    };

    const onEditClick = (category) => {
        localStorage.setItem("categoryToEdit", JSON.stringify(category));
        navigate(`/admin/editCategory/${category.categoryId}`);
    };

    return (
        <Container activeNavId={6}>
            <Toaster />
            {data.length === 0 ? (
                <Info text="No categories found!" />
            ) : (
                <div style={cardWrapper}>
                    <h2 style={cardTitle}>Categories Management</h2>
                    <div style={tableWrapper}>
                        <table style={tableStyle}>
                            <thead style={theadStyle}>
                                <tr>
                                    <th>Category Id</th>
                                    <th>Category Name</th>
                                    <th>Type</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((item, idx) => (
                                    <tr key={item.categoryId} style={idx % 2 === 0 ? rowEven : rowOdd}>
                                        <td>{"C" + String(item.categoryId).padStart(5, '0')}</td>
                                        <td>{item.categoryName}</td>
                                        <td>{item.transactionType.transactionTypeName}</td>
                                        <td style={{ color: item.enabled ? "#28A745" : "#FF4C4C", fontWeight: 600 }}>
                                            {item.enabled ? "Enabled" : "Disabled"}
                                        </td>
                                        <td style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                            <button style={editBtnStyle} onClick={() => onEditClick(item)}>Edit</button>
                                            <button
                                                style={{
                                                    ...statusBtnStyle,
                                                    backgroundColor: '#000'
                                                }}
                                                onClick={() => disableOrEnable(item.categoryId)}
                                            >
                                                {item.enabled ? "Disable" : "Enable"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </Container>
    );
}

export default AdminCategoriesManagement;

// --- Styles ---
const cardWrapper = {
    maxWidth: '900px',
    margin: '30px auto',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    backgroundColor: '#fff'
};

const cardTitle = {
    textAlign: 'center',
    fontSize: '22px',
    fontWeight: 700,
    marginBottom: '20px',
    color: '#1f2937'
};

const tableWrapper = {
    overflowX: 'auto',
    borderRadius: '12px'
};

const tableStyle = {
    width: '100%',
    borderCollapse: 'separate',
    borderSpacing: '0',
    fontFamily: 'Arial, sans-serif'
};

const theadStyle = {
    backgroundColor: '#f8f9fa',
    textAlign: 'left',
    fontWeight: 600,
    fontSize: '14px',
    color: '#555'
};

const rowEven = {
    backgroundColor: '#fff',
    transition: 'all 0.2s',
};

const rowOdd = {
    backgroundColor: '#f5f5f5',
    transition: 'all 0.2s',
};

const editBtnStyle = {
    padding: '6px 12px',
    backgroundColor: '#555',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    transition: 'all 0.2s'
};

const statusBtnStyle = {
    padding: '6px 12px',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600,
    transition: 'all 0.2s'
};
