import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import AdminService from "../../services/adminService";
import { Link, useNavigate, useParams } from "react-router-dom";
import Container from "../../components/utils/Container";
import toast, { Toaster } from "react-hot-toast";

function EditCategory() {
    const { categoryId } = useParams();
    const { register, handleSubmit, reset, formState } = useForm();
    const [isSaving, setIsSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCategory = async () => {
            let category = JSON.parse(localStorage.getItem('categoryToEdit'));

            if (!category || category.categoryId != categoryId) {
                try {
                    const response = await AdminService.getCategoryById(categoryId);
                    if (response.data.status === 'SUCCESS') {
                        category = response.data.response;
                    } else {
                        toast.error("Failed to fetch category information!");
                        return;
                    }
                } catch {
                    toast.error("Failed to fetch category information!");
                    return;
                }
            }

            reset({
                cname: category.categoryName,
                type: String(category.transactionType.transactionTypeId)
            });

            localStorage.removeItem('categoryToEdit');
        };

        fetchCategory();
    }, [categoryId, reset]);

    const onSubmit = async (data) => {
        setIsSaving(true);
        try {
            const response = await AdminService.updatecategory(categoryId, data.cname, data.type);
            if (response.data.status === 'SUCCESS') {
                toast.success("Category updated successfully!");
                navigate('/admin/categories');
            } else {
                toast.error(response.data.response || "Failed to update category!");
            }
        } catch {
            toast.error("Failed to update category: Try again later!");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container activeNavId={6}>
            <Toaster />
            <div style={{ maxWidth: '500px', margin: '30px auto', padding: '30px', background: '#fff', borderRadius: '12px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
                <h2 style={{ textAlign: 'center', fontSize: '22px', fontWeight: 700, color: '#1f2937' }}>Edit Category</h2>
                <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontWeight: 600, fontSize: '14px', color: '#374151' }}>Category Name</label>
                        <input
                            type="text"
                            {...register('cname', { required: "Category name is required!", maxLength: { value: 30, message: "Max 30 characters allowed!" } })}
                            style={{ padding: '10px 12px', borderRadius: '8px', border: '1px solid #d1d5db', outline: 'none', fontSize: '14px' }}
                        />
                        {formState.errors.cname && <small style={{ color: '#FF4C4C', fontSize: '12px' }}>{formState.errors.cname.message}</small>}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontWeight: 600, fontSize: '14px', color: '#374151' }}>Transaction Type</label>
                        <div style={{ display: 'flex', gap: '20px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                <input type="radio" value={1} {...register('type', { required: "Transaction type is required!" })} /> Expense
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                <input type="radio" value={2} {...register('type', { required: "Transaction type is required!" })} /> Income
                            </label>
                        </div>
                        {formState.errors.type && <small style={{ color: '#FF4C4C', fontSize: '12px' }}>{formState.errors.type.message}</small>}
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="submit"
                            value={isSaving ? "Saving..." : "Save Category"}
                            disabled={isSaving}
                            style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', backgroundColor: '#000', color: '#fff', cursor: 'pointer', fontWeight: 600 }}
                        />
                        <Link
                            to="/admin/categories"
                            style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #000', textAlign: 'center', textDecoration: 'none', color: '#000', fontWeight: 600 }}
                        >Cancel</Link>
                    </div>
                </form>
            </div>
        </Container>
    );
}

export default EditCategory;
