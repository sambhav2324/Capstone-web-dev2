import { useExpenses } from "../context/ExpenseContext";
import { PieChart, Pie, Cell } from "recharts";

export default function ChartDashboard() {
    const { expenses } = useExpenses();

    const data = expenses.map(e => ({
        name: e.title,
        value: e.amount
    }));

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="p-4">
            <h2>Total Spending: ₹{total}</h2>

            <PieChart width={400} height={300}>
                <Pie data={data} dataKey="value" outerRadius={100}>
                    {data.map((_, i) => <Cell key={i} />)}
                </Pie>
            </PieChart>

            {total > 5000 && (
                <p className="text-red-500">⚠️ You are overspending!</p>
            )}
            
        </div>
    );
}