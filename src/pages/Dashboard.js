import { useState, useEffect } from "react";

function Dashboard() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [expenses, setExpenses] = useState([]);

  // FETCH EXPENSES
  const fetchExpenses = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:9090/expenses", {

        method: "GET",

        headers: {
          "Authorization": `Bearer ${token}`
        }

      });

      const data = await response.json();

      console.log(data);

      setExpenses(data);

    } catch (error) {

      console.log(error);
    }
  };

  // LOAD EXPENSES WHEN PAGE OPENS
  useEffect(() => {

    fetchExpenses();

  }, []);

  // ADD EXPENSE
  const addExpense = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:9090/expenses", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },

        body: JSON.stringify({
          title: title,
          amount: amount,
          category: category
        })

      });

      const data = await response.json();

      console.log(data);

      alert("Expense Added Successfully");

      // REFRESH EXPENSE LIST
      fetchExpenses();

      // CLEAR INPUTS
      setTitle("");
      setAmount("");
      setCategory("");

    } catch (error) {

      console.log(error);

      alert("Failed To Add Expense");
    }
  };
       const deleteExpense = async (id) => {

  try {

    const token = localStorage.getItem("token");

    await fetch(`http://localhost:9090/expenses/${id}`, {

      method: "DELETE",

      headers: {
        "Authorization": `Bearer ${token}`
      }

    });

    alert("Expense Deleted");

    fetchExpenses();

  } catch (error) {

    console.log(error);

    alert("Failed To Delete Expense");
  }
};

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Expense Dashboard
            </h2>

            {/* TITLE */}
            <input
              type="text"
              placeholder="Enter Title"
              className="form-control mb-3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* AMOUNT */}
            <input
              type="number"
              placeholder="Enter Amount"
              className="form-control mb-3"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            {/* CATEGORY */}
            <input
              type="text"
              placeholder="Enter Category"
              className="form-control mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            {/* ADD BUTTON */}
            <button
              className="btn btn-warning w-100"
              onClick={addExpense}
            >
              Add Expense
            </button>

            <hr />

            <h4 className="mt-4">
              Expense List
            </h4>

            <ul className="list-group mt-3">

              {expenses.map((expense) => (

                <li
                  key={expense.id}
                  className="list-group-item"
                >

                  <div className="d-flex justify-content-between align-items-center">

                  <span>
                 {expense.title} - ₹{expense.amount} - {expense.category}
                 </span>

                 <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteExpense(expense.id)}
                 >
                 Delete
                 </button>

                 </div>

                </li>

              ))}

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;