import { useExpenses } from "../context/ExpenseContext";

export default function ExpenseList() {
    const { expenses, deleteExpense } = useExpenses();

    // ✅ This must be INSIDE the function
    if (expenses.length === 0) {
        return <p className="text-gray-500">No expenses added yet.</p>;
    }

    return (
        <div className="space-y-2">
            {expenses.map(exp => (
                <div
                    key={exp.id}
                    className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm hover:bg-gray-100 transition"
                >
                    <span className="font-medium">
                        {exp.title} - ₹{exp.amount}
                    </span>
                    <button
                        onClick={() => deleteExpense(exp.id)}
                        className="text-red-500 hover:text-red-700"
                    >
                        ❌
                    </button>
                </div>
            ))}
        </div>
    );
}