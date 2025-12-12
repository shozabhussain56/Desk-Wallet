import { useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function SavedTransactionForm({ categories, onSubmit, isDeleting, isSaving, transaction, onDelete }) {
    const { register, handleSubmit, watch, reset, formState } = useForm();
    const date = useRef({});
    date.current = watch('date');
    const navigate = useNavigate();

    useEffect(() => {
        if (transaction && transaction.planId) {
            reset({
                category: String(transaction.categoryId),
                frequency: transaction.frequency,
                description: transaction.description,
                amount: transaction.amount,
                date: transaction.upcomingDate.split('T')[0]
            });
        }
    }, [reset, transaction]);

    const deleteTransaction = (e, id) => {
        e.preventDefault();
        onDelete(id);
    };

    const cancelProcess = (e) => {
        e.preventDefault();
        navigate("/user/savedTransactions");
    };

    const inputStyle = {
        padding: '8px 12px',
        fontSize: '14px',
        borderRadius: '8px',
        border: '1px solid #ccc',
        width: '100%',
        outline: 'none',
        transition: '0.2s all',
        boxSizing: 'border-box'
    };

    const labelStyle = {
        fontWeight: '500',
        marginBottom: '5px',
        color: '#333'
    };

    const errorStyle = {
        color: '#FF4C4C',
        fontSize: '12px',
        marginTop: '3px'
    };

    const buttonStyle = {
        padding: '10px 20px',
        borderRadius: '8px',
        border: 'none',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px',
        transition: '0.2s all'
    };

    const hoverButton = (e) => {
        e.target.style.backgroundColor = '#fff';
        e.target.style.color = '#000';
        e.target.style.border = '1px solid #000';
    };

    const leaveButton = (e) => {
        e.target.style.backgroundColor = '#000';
        e.target.style.color = '#fff';
        e.target.style.border = 'none';
    };

    return (
        <div style={pageWrapper}>
            <div style={cardStyle}>
                <h2 style={headerStyle}>Edit Saved Transaction</h2>
                <form 
                    onSubmit={handleSubmit(onSubmit)} 
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}
                >
                    {/* Transaction Category */}
                    <div>
                        <label style={labelStyle}>Transaction Category</label>
                        <select 
                            {...register('category', { required: "Category is required" })}
                            style={inputStyle}
                            defaultValue={transaction ? String(transaction.categoryId) : ''}
                        >
                            <option value="" disabled>Select Category</option>
                            {categories.filter(cat => cat.enabled).map(cat => (
                                <option key={cat.categoryId} value={cat.categoryId}>{cat.categoryName}</option>
                            ))}
                        </select>
                        {formState.errors.category && <span style={errorStyle}>{formState.errors.category.message}</span>}
                    </div>

                    {/* Transaction Description */}
                    <div>
                        <label style={labelStyle}>Transaction Description</label>
                        <input
                            type="text"
                            {...register('description', { maxLength: { value: 50, message: "Max 50 characters" } })}
                            style={inputStyle}
                        />
                        {formState.errors.description && <span style={errorStyle}>{formState.errors.description.message}</span>}
                    </div>

                    {/* Amount */}
                    <div>
                        <label style={labelStyle}>Amount</label>
                        <input
                            type="text"
                            {...register('amount', { required: "Amount is required", pattern: { value: /^[0-9.]+$/, message: "Invalid amount" } })}
                            style={inputStyle}
                        />
                        {formState.errors.amount && <span style={errorStyle}>{formState.errors.amount.message}</span>}
                    </div>

                    {/* Frequency */}
                    <div>
                        <label style={labelStyle}>Frequency</label>
                        <select 
                            {...register('frequency')}
                            style={inputStyle}
                        >
                            <option value="ONE_TIME">One time</option>
                            <option value="DAILY">Daily</option>
                            <option value="MONTHLY">Monthly</option>
                        </select>
                        {formState.errors.frequency && <span style={errorStyle}>{formState.errors.frequency.message}</span>}
                    </div>

                    {/* Start Date */}
                    <div>
                        <label style={labelStyle}>Start Date</label>
                        <input
                            type="date"
                            {...register('date')}
                            value={(date.current === undefined) ? new Date().toISOString().split('T')[0] : date.current}
                            style={inputStyle}
                        />
                        {formState.errors.date && <span style={errorStyle}>{formState.errors.date.message}</span>}
                    </div>

                    {/* Buttons span two columns */}
                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '15px', marginTop: '20px' }}>
                        <button
                            type="submit"
                            style={{ ...buttonStyle, backgroundColor: '#000', color: '#fff', flex: 1 }}
                            onMouseEnter={hoverButton}
                            onMouseLeave={leaveButton}
                        >
                            {isSaving ? 'Saving...' : 'Save'}
                        </button>
                        <button
                            type="button"
                            style={{ ...buttonStyle, backgroundColor: '#555', color: '#fff', flex: 1 }}
                            onClick={cancelProcess}
                            onMouseEnter={hoverButton}
                            onMouseLeave={leaveButton}
                        >
                            Cancel
                        </button>
                    </div>

                    {/* Delete Button span two columns */}
                    {transaction && (
                        <div style={{ gridColumn: 'span 2' }}>
                            <button
                                style={{ ...buttonStyle, backgroundColor: '#FF4C4C', color: '#fff', width: '100%' }}
                                onClick={(e) => deleteTransaction(e, transaction.planId)}
                                onMouseEnter={hoverButton}
                                onMouseLeave={leaveButton}
                            >
                                {isDeleting ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
}

export default SavedTransactionForm;

// --- Styles ---
const pageWrapper = {
    display: 'flex',
    justifyContent: 'center',
    padding: '40px 15px'
};

const cardStyle = {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '700px',
    boxSizing: 'border-box'
};

const headerStyle = {
    fontSize: '24px',
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginBottom: '30px'
};
