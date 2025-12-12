import { useState } from "react";
import { useForm } from 'react-hook-form';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import '../../assets/styles/transactionList.css'

function Budget({totalExpense, budgetAmount, saveBudget, currentMonth}) {

    const { register, handleSubmit, reset, formState } = useForm();
    const [formToggle, setFormToggle] = useState(false)
    const balance = (budgetAmount-totalExpense < 0) ? 0 : budgetAmount-totalExpense

    const toggleForm = (e) => {
        e.preventDefault()
        setFormToggle(!formToggle)
        reset({amount: budgetAmount})
    }

    const onSubmit = (formData) => {
        saveBudget(formData)
        setFormToggle(!formToggle)
        reset({amount: budgetAmount})
    }

    const data2 = [
        { name: 'Spent', value: totalExpense },
        { name: 'Balace', value:  balance}
    ];

    const COLORS2 = ["#ff6464", "#53d37d"];

    return (
        <>
            <div className='chart'>
                <div className="chart-top">
                    <h2>Budget: {budgetAmount}</h2> 
                    {
                        (currentMonth.id === new Date().getMonth() + 1) && (
                            <button 
                                onClick={toggleForm}
                                style={{
                                    background: '#000',
                                    color: '#fff',
                                    borderRadius: '0px',
                                    padding: '6px 12px',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                Edit
                            </button>
                        )
                    }
                </div>

                <ResponsiveContainer height={220}>
                    <PieChart width={50} height={100}>
                        <Pie
                            data={data2}
                            cx={280}
                            cy={140}
                            startAngle={180}
                            endAngle={0}
                            innerRadius={80}
                            outerRadius={110}
                            fill="#000"
                            paddingAngle={0}
                            dataKey="value"
                            label
                        >
                            {data2.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS2[index]} />
                            ))}
                        </Pie>
                        <Legend />
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>

                <h4>Remaining: {budgetAmount - totalExpense}</h4>
            </div>

            {formToggle && (
                <div 
                    className='budget-form active' 
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        width: '100%',
                        height: '100%',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <form 
                        className='auth-form t-form' 
                        onSubmit={handleSubmit(onSubmit)}
                        style={{
                            backgroundColor: '#fff',
                            padding: '30px',
                            borderRadius: '8px',
                            width: '400px',
                            maxWidth: '90%',
                        }}
                    >
                        <h1 style={{ color: '#000' }}>Budget settings</h1>
                        <hr/>

                        <div className='input-box'>
                            <label style={{ color: '#000' }}>Amount</label><br />
                            <input
                                type='text'
                                {...register('amount', {
                                    required: "Amount is required!",
                                    pattern: { value: /^[0-9.]{1,}$/g, message: "Invalid amount!" }
                                })}
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    marginTop: '5px',
                                    borderRadius: '4px',
                                    border: '1px solid #ccc',
                                    backgroundColor: '#fff',
                                    color: '#000',
                                }}
                            />
                            {formState.errors.amount && <small style={{ color: 'red' }}>{formState.errors.amount.message}</small>}
                        </div>

                        <div className='t-btn input-box' style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
                            <input 
                                type='submit' 
                                value="Save"
                                className="button button-fill" 
                                style={{
                                    flex: 1,
                                    marginRight: '10px',
                                    padding: '10px',
                                    backgroundColor: '#000',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            />
                            <input 
                                type='button' 
                                value='Cancel' 
                                onClick={(e) => toggleForm(e)}
                                style={{
                                    flex: 1,
                                    marginLeft: '10px',
                                    padding: '10px',
                                    backgroundColor: '#ccc',
                                    color: '#000',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                }}
                            />
                        </div>
                    </form>
                </div>
            )}
        </>
    )
}

export default Budget;
