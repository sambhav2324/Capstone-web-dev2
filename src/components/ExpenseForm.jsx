import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";

export default function ExpenseForm() {
    const { addExpense } = useExpenses();
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        addExpense({ title, amount: Number(amount) });
        setTitle("");
        setAmount("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-3">
            <input
                className="border p-2 rounded-lg w-full"
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <input
                className="border p-2 rounded-lg w-40"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />
            <button className="bg-green-500 text-white px-4 py-2 rounded-lg">
                Add
            </button>
        </form>
    );
}