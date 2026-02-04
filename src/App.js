import { useState, useEffect } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [transactions, setTransactions] = useState([]);
  const income=transactions
  .filter((t)=>t.type ==="income")
  .reduce((sum,t)=>sum + t.amount,0);
  const expense=transactions
  .filter((t)=>t.type ==="expense")
  .reduce((sum,t)=>sum + t.amount,0);
  const balance=income - expense;


  // Fetch transactions from backend
  const getTransactions = async () => {
    const res = await fetch("http://localhost:5000/api/transactions");
    const data = await res.json();
    setTransactions(data);
  };

  useEffect(() => {
    getTransactions();
  }, []);

  // Submit transaction
  const handleSubmit = async (e) => {
    e.preventDefault();

    const transaction = {
      amount: Number(amount),
      type,
    };

    await fetch("http://localhost:5000/api/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
    });

    setAmount("");
    getTransactions();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Money Manager App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">Add Transaction</button>
      </form>

      <h2>Transactions</h2>
      <h2>Summary</h2>
      <p>Income:{income}</p>
      <p>Expense:{expense}</p>
      <p>Balance:{balance}</p>
      <ul>
        {transactions.map((t, index) => (
          <li key={index}>
            {t.type} - ₹{t.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
