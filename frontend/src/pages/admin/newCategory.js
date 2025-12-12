import { useState } from "react";
import { useForm } from "react-hook-form";
import AdminService from "../../services/adminService";
import { useNavigate } from "react-router-dom";
import Container from "../../components/utils/Container";
import toast, { Toaster } from "react-hot-toast";

function NewCategory() {
    const { register, handleSubmit, formState } = useForm();
    const [isSaving, setIsSaving] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        setIsSaving(true);
        try {
            const response = await AdminService.addNewcategory(data.cname, data.type);
            if (response.data.status === 'SUCCESS') {
                toast.success("Category added successfully!");
                navigate('/admin/categories');
            } else {
                toast.error(response.data.response || "Failed to add category!");
            }
        } catch {
            toast.error("Failed to add category: Try again later!");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container activeNavId={7}>
            <Toaster />
            <div style={cardWrapper}>
                <h2 style={cardTitle}>Add New Category</h2>
                <form style={formStyle} onSubmit={handleSubmit(onSubmit)}>
                    <div style={inputBox}>
                        <label style={labelStyle}>Category Name</label>
                        <input
                            type="text"
                            {...register('cname', {
                                required: "Category name is required!",
                                maxLength: { value: 30, message: "Max 30 characters allowed!" }
                            })}
                            style={inputStyle}
                        />
                        {formState.errors.cname && <small style={errorStyle}>{formState.errors.cname.message}</small>}
                    </div>

                    <div style={inputBox}>
                        <label style={labelStyle}>Transaction Type</label>
                        <div style={radioGroup}>
                            <label style={radioLabel}>
                                <input type="radio" value={1} {...register('type', { required: "Transaction type is required!" })} />
                                Expense
                            </label>
                            <label style={radioLabel}>
                                <input type="radio" value={2} {...register('type', { required: "Transaction type is required!" })} />
                                Income
                            </label>
                        </div>
                        {formState.errors.type && <small style={errorStyle}>{formState.errors.type.message}</small>}
                    </div>

                    <div style={buttonGroup}>
                        <input
                            type="submit"
                            value={isSaving ? "Saving..." : "Save Category"}
                            disabled={isSaving}
                            style={submitBtn}
                        />
                        <button
                            type="button"
                            onClick={() => navigate('/admin/categories')}
                            style={cancelBtn}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </Container>
    );
}

export default NewCategory;

// --- Styles ---
const cardWrapper = {
    maxWidth: '500px',
    margin: '30px auto',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const cardTitle = {
    textAlign: 'center',
    fontSize: '22px',
    fontWeight: 700,
    color: '#1f2937'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
};

const inputBox = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
};

const labelStyle = {
    fontWeight: 600,
    fontSize: '14px',
    color: '#374151'
};

const inputStyle = {
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    outline: 'none',
    fontSize: '14px',
    transition: 'all 0.2s',
};

const errorStyle = {
    color: '#FF4C4C',
    fontSize: '12px'
};

const radioGroup = {
    display: 'flex',
    gap: '20px'
};

const radioLabel = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '14px',
    color: '#374151',
    cursor: 'pointer'
};

const buttonGroup = {
    display: 'flex',
    gap: '10px'
};

const submitBtn = {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#000',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s'
};

const cancelBtn = {
    flex: 1,
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #000',
    backgroundColor: '#fff',
    color: '#000',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s'
};
