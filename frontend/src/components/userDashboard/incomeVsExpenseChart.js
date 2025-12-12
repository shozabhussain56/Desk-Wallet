import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer, 
    LabelList 
} from 'recharts';

function IncomeVsExpenseChart({ data }) {

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div style={{
                    background: "#fff",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                    fontSize: "14px",
                    color: "#333"
                }}>
                    <p style={{ margin: 0, fontWeight: 600 }}>{payload[0].payload.monthName}</p>
                    <p style={{ margin: "4px 0", color: "#28A745" }}>Income: PKR {payload[1]?.value?.toLocaleString()}</p>
                    <p style={{ margin: 0, color: "#FF4C4C" }}>Expense: PKR {payload[0]?.value?.toLocaleString()}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div 
            style={{
                width: "100%",
                height: "80vh",
                padding: "20px",
                borderRadius: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                background: "linear-gradient(145deg, #ffffff, #f9faff)",
                display: "flex",
                flexDirection: "column",
                boxSizing: "border-box"
            }}
        >
            <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "20px", color: "#333" }}>
                Income vs Expense
            </h2>

            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
                >
                    <CartesianGrid strokeDasharray="4 4" stroke="rgba(0,0,0,0.05)" />
                    <XAxis 
                        dataKey="monthName"
                        axisLine={{ stroke: "#ccc" }}
                        tickLine={false}
                        tick={{ fontSize: 13, fill: "#555" }}
                    />
                    <YAxis 
                        axisLine={{ stroke: "#ccc" }}
                        tickLine={false}
                        tick={{ fontSize: 13, fill: "#555" }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.05)" }} />
                    <Legend 
                        wrapperStyle={{ 
                            paddingTop: "10px", 
                            fontSize: "14px",
                            color: "#555"
                        }} 
                    />

                    <Bar 
                        dataKey="totalExpense" 
                        name="Expense" 
                        fill="#FF4C4C" 
                        barSize={28} 
                        radius={[10, 10, 0, 0]} 
                        animationDuration={1500}
                    >
                        <LabelList dataKey="totalExpense" position="top" formatter={(val) => val.toLocaleString()} />
                    </Bar>

                    <Bar 
                        dataKey="totalIncome" 
                        name="Income" 
                        fill="#28A745" 
                        barSize={28} 
                        radius={[10, 10, 0, 0]} 
                        animationDuration={1500}
                    >
                        <LabelList dataKey="totalIncome" position="top" formatter={(val) => val.toLocaleString()} />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export default IncomeVsExpenseChart;
