import { useForm } from 'react-hook-form';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function TransactionForm({ categories, onSubmit, isDeleting, isSaving, transaction, onDelete }) {
    const { register, handleSubmit, watch, reset, setValue, formState } = useForm();
    const date = useRef({});
    date.current = watch('date');
    const selectedCategory = watch('category');
    const navigate = useNavigate();

    useEffect(() => {
        if (transaction && transaction.transactionId) {
            reset({
                category: String(transaction.categoryId),
                description: transaction.description,
                amount: transaction.amount,
                date: transaction.date.split('T')[0]
            });
        } else if (categories.length > 0) {
            setValue('category', String(categories[0].categoryId));
        }
    }, [reset, setValue, transaction, categories]);

    const deleteTransaction = (e, id) => {
        e.preventDefault();
        onDelete(id);
    };

    const cancelProcess = (e) => {
        e.preventDefault();
        navigate('/user/transactions');
    };

    const inputStyle = {
        width: '98%',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        color: 'black',
        backgroundColor: 'white',
        outline: 'none',
        fontSize: '14px',
        marginTop: '4px'
    };

    const labelStyle = {
        color: 'black',
        fontWeight: '500',
        marginBottom: '4px',
        display: 'block'
    };

    const errorStyle = {
        color: 'red',
        marginTop: '4px'
    };

    const handleInputHover = (e) => e.target.style.borderColor = 'black';
    const handleInputLeave = (e) => e.target.style.borderColor = '#ccc';
    const handleButtonHover = (e) => {
        e.target.style.backgroundColor = 'white';
        e.target.style.color = 'black';
    };
    const handleButtonLeave = (e) => {
        e.target.style.backgroundColor = 'black';
        e.target.style.color = 'white';
    };

    return (
        <form
            className="auth-form t-form"
            onSubmit={handleSubmit(onSubmit)}
            style={{ color: 'black' }}
        >
            {/* Transaction Category Dropdown */}
            <div className='input-box'>
                <label style={labelStyle}>Transaction Category</label>
                <select
                    {...register('category', { required: "Category is required" })}
                    value={selectedCategory || ""}
                    onChange={(e) => setValue('category', e.target.value)}
                    style={inputStyle}
                    onMouseEnter={handleInputHover}
                    onMouseLeave={handleInputLeave}
                >
                    <option value="" disabled>Select Category</option>
                    {categories.filter(cat => cat.enabled).map((cat) => (
                        <option key={cat.categoryId} value={String(cat.categoryId)}>
                            {cat.categoryName}
                        </option>
                    ))}
                </select>
                {formState.errors.category && <small style={errorStyle}>{formState.errors.category.message}</small>}
            </div>

            {/* Description */}
            <div className='input-box'>
                <label style={labelStyle}>Transaction Description</label>
                <input
                    type='text'
                    {...register('description', {
                        maxLength: { value: 50, message: "Description can have at most 50 characters!" }
                    })}
                    style={inputStyle}
                    onMouseEnter={handleInputHover}
                    onMouseLeave={handleInputLeave}
                />
                {formState.errors.description && <small style={errorStyle}>{formState.errors.description.message}</small>}
            </div>

            {/* Amount */}
            <div className='input-box'>
                <label style={labelStyle}>Amount</label>
                <input
                    type='text'
                    {...register('amount', {
                        required: "Amount is required!",
                        pattern: { value: /^[0-9.]{1,}$/g, message: "Invalid amount!" }
                    })}
                    style={inputStyle}
                    onMouseEnter={handleInputHover}
                    onMouseLeave={handleInputLeave}
                />
                {formState.errors.amount && <small style={errorStyle}>{formState.errors.amount.message}</small>}
            </div>

            {/* Date */}
            <div className='input-box'>
                <label style={labelStyle}>Date</label>
                <input
                    type='date'
                    value={date.current || new Date().toISOString().split('T')[0]}
                    {...register('date')}
                    style={inputStyle}
                    onMouseEnter={handleInputHover}
                    onMouseLeave={handleInputLeave}
                />
                {formState.errors.date && <small style={errorStyle}>{formState.errors.date.message}</small>}
            </div>

            {/* Buttons */}
            <div className='t-btn input-box' style={{ display: 'flex', justifyContent: 'space-between' }}>
                <input
                    type='submit'
                    value={isSaving ? "Saving..." : 'Save transaction'}
                    className={isSaving ? "button button-fill loading" : "button button-fill"}
                    style={{ width: '49%', height: '40px', backgroundColor: 'black', color: 'white', border: '1px solid black' }}
                    onMouseEnter={handleButtonHover}
                    onMouseLeave={handleButtonLeave}
                />
                <input
                    type='button'
                    className='button outline'
                    value='Cancel'
                    onClick={cancelProcess}
                    style={{ width: '49%', height: '40px', backgroundColor: 'black', marginTop: '0px', color: 'white', border: '1px solid black' }}
                    onMouseEnter={handleButtonHover}
                    onMouseLeave={handleButtonLeave}
                />
            </div>

            {transaction &&
                <div className='t-btn input-box'>
                    <button
                        className={isDeleting ? "button delete loading" : "button delete"}
                        onClick={(e) => deleteTransaction(e, transaction.transactionId)}
                        style={{ width: '98%', height: '40px', backgroundColor: 'black', color: 'white', border: '1px solid black' }}
                        onMouseEnter={handleButtonHover}
                        onMouseLeave={handleButtonLeave}
                    >
                        {isDeleting ? "Deleting..." : 'Delete transaction'}
                    </button>
                </div>
            }
        </form>
    );
}

export default TransactionForm;
