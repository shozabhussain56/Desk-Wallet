import React, { useState } from 'react';
import '../../assets/styles/dashboard.css';
import useDashboard from '../../hooks/useDashboard';
import Info from '../../components/utils/Info';
import Container from '../../components/utils/Container';
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { generatePDF } from '../../components/utils/exportPDF';

function Dashboard() {
    const months = getMonths();
    const [currentMonth, setMonth] = useState(months[0] || {
        id: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        monthName: new Date().toLocaleString('en-US', { month: 'long' })
    });

    const [isBudgetEditing, setIsBudgetEditing] = useState(false);
    const [openCategoryIndex, setOpenCategoryIndex] = useState(null);

    const [
        total_expense,
        total_income,
        cash_in_hand,
        no_of_transactions,
        categorySummary,
        budgetAmount,
        saveBudget,
        isLoading,
        isError
    ] = useDashboard(currentMonth);

    const remainingBudget = budgetAmount - total_expense < 0 ? 0 : budgetAmount - total_expense;

    const onMonthChange = (id) => {
        const month = months.find(m => m.id == id);
        if (month) setMonth(month);
        setIsBudgetEditing(false);
        setOpenCategoryIndex(null);
    };

    const { register, handleSubmit, reset } = useForm({ defaultValues: { amount: budgetAmount } });

    const onBudgetSubmit = (data) => {
        saveBudget({ amount: parseFloat(data.amount) });
        setIsBudgetEditing(false);
        reset({ amount: data.amount });
    };

    const toggleBudgetEdit = () => {
        setIsBudgetEditing(!isBudgetEditing);
        reset({ amount: budgetAmount });
    };

    const COLORS = ["#ff6e6e", "#ffb26e", "#e6cd10", "#00a33c", "#6ea1ff", "#a36eff", "#ff6eff", "#6ee0ff", "#676d6e"];

    return (
        <Container activeNavId={0}>
            <Toaster />

            {isError && toast.error("Failed to fetch information. Try again later!")}

            {!isError && <MonthSelector months={months} onMonthChange={onMonthChange} />}

            {!isError && total_expense === 0 && <Info text="You have no expenses in this month!" />}

            {!isError && total_expense !== 0 && currentMonth && (
                <>
                    <div style={{ marginBottom: '10px' }}>
                        <button
                            onClick={() => generatePDF(categorySummary, total_income, total_expense, cash_in_hand, currentMonth.monthName, currentMonth.year)}
                            style={{
                                padding: '6px 12px',
                                backgroundColor: 'black', // changed to black
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Export PDF
                        </button>
                    </div>

                    <table className="dashboard-table">
                        <thead>
                            <tr>
                                <th style={{ color: 'black' }}>Category</th>
                                <th style={{ color: 'black' }}>Amount</th>
                                <th style={{ color: 'black' }}>Visualization</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Income</td>
                                <td>Rs. {total_income}</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>Cash</td>
                                <td>Rs. {cash_in_hand}</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>No. of Transactions</td>
                                <td>{no_of_transactions}</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>Expense</td>
                                <td>Rs. {total_expense}</td>
                                <td></td>
                            </tr>

                            {categorySummary.length > 0 && (
                                <>
                                    <tr>
                                        <td colSpan={3}><strong>Category-wise Expenses</strong></td>
                                    </tr>

                                    {categorySummary.map((c, idx) => (
                                        <React.Fragment key={idx}>
                                            <tr
                                                onClick={() =>
                                                    setOpenCategoryIndex(openCategoryIndex === idx ? null : idx)
                                                }
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <td style={{ padding: '8px', color: 'black', fontWeight: 'bold' }}>
                                                    {c.category_name}
                                                </td>

                                                <td style={{ padding: '8px', color: 'black' }}>
                                                    Rs. {c.amount}
                                                </td>

                                                <td style={{ padding: '8px' }}>
                                                    <div
                                                        style={{
                                                            height: '12px',
                                                            width: `${total_expense > 0 ? (c.amount / total_expense) * 100 : 0}%`,
                                                            backgroundColor: COLORS[idx % COLORS.length],
                                                            borderRadius: '4px'
                                                        }}
                                                    ></div>
                                                </td>
                                            </tr>

                                            {openCategoryIndex === idx && (
                                                <tr>
                                                    <td colSpan={3}>
                                                        <div style={{ width: '100%', height: 200 }}>
                                                            <ResponsiveContainer>
                                                                <PieChart>
                                                                    <Pie
                                                                        data={[
                                                                            { name: c.category_name, value: c.amount },
                                                                            { name: 'Remaining', value: total_expense - c.amount }
                                                                        ]}
                                                                        dataKey="value"
                                                                        nameKey="name"
                                                                        innerRadius={50}
                                                                        outerRadius={80}
                                                                        label
                                                                    >
                                                                        <Cell fill={COLORS[idx % COLORS.length]} />
                                                                        <Cell fill="#ccc" />
                                                                    </Pie>
                                                                    <Tooltip />
                                                                    <Legend />
                                                                </PieChart>
                                                            </ResponsiveContainer>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </React.Fragment>
                                    ))}
                                </>
                            )}

                            <tr>
                                <td>Budget</td>
                                <td>
                                    {isBudgetEditing ? (
                                        <form onSubmit={handleSubmit(onBudgetSubmit)} style={{ display: 'flex', gap: '5px' }}>
                                            <input
                                                type="text"
                                                {...register('amount', {
                                                    required: "Required",
                                                    pattern: { value: /^[0-9.]+$/, message: "Invalid number" }
                                                })}
                                                style={{ width: '100px', padding: '4px' }}
                                            />

                                            <button
                                                type="submit"
                                                style={{
                                                    padding: '4px 8px',
                                                    backgroundColor: 'black',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '0px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Save
                                            </button>

                                            <button
                                                type="button"
                                                onClick={toggleBudgetEdit}
                                                style={{
                                                    padding: '4px 8px',
                                                    backgroundColor: 'black',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '0px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </form>
                                    ) : (
                                        <>
                                            Rs. {budgetAmount}{" "}
                                            {currentMonth.id === new Date().getMonth() + 1 && (
                                                <button
                                                    onClick={toggleBudgetEdit}
                                                    style={{
                                                        marginLeft: '10px',
                                                        padding: '4px 8px',
                                                        backgroundColor: 'black',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '0px',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    Edit
                                                </button>
                                            )}
                                        </>
                                    )}
                                </td>

                                <td>Remaining: Rs. {remainingBudget}</td>
                            </tr>
                        </tbody>
                    </table>
                </>
            )}
        </Container>
    );
}

export default Dashboard;

function getMonths() {
    const months = [];
    const current_date = new Date();
    for (let i = 0; i <= 11; i++) {
        const date = new Date(current_date.getFullYear(), current_date.getMonth() - i, 1);
        months.push({
            id: date.getMonth() + 1,
            year: date.getFullYear(),
            monthName: date.toLocaleString('en-US', { month: 'long' })
        });
    }
    return months;
}

function MonthSelector({ months, onMonthChange }) {
    return (
        <div style={{ margin: '20px 0' }}>
            <select onChange={(e) => onMonthChange(e.target.value)}>
                {months.map((m) => (
                    <option value={m.id} key={m.id}>
                        {m.monthName} {m.year}
                    </option>
                ))}
            </select>
        </div>
    );
}
