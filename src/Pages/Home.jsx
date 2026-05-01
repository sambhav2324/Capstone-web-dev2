import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-100 py-10">
            <div className="max-w-3xl mx-auto space-y-6">

                {/* Add Expense Card */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-lg font-semibold mb-4">Add Expense</h2>
                    <ExpenseForm />
                </div>

                {/* Expense List Card */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-lg font-semibold mb-4">Expenses</h2>
                    <ExpenseList />
                </div>

            </div>
        </div>
    );
}