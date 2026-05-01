import { useExpenses } from "../context/ExpenseContext";

export default function Filters() {
    const { setFilter } = useExpenses();

    return (
        <div className="filters">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("income")}>Income</button>
            <button onClick={() => setFilter("expense")}>Expense</button>
        </div>
    );
}