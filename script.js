// ==============================
// Daily Expense Tracker
// ==============================

// Input Fields
const titleInput = document.getElementById("title");
const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");

// Buttons & Elements
const addExpenseBtn = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const filterCategory = document.getElementById("filterCategory");

// Load Expenses from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// ==============================
// Display Expenses
// ==============================

function displayExpenses(filter = "All") {

    expenseList.innerHTML = "";

    let total = 0;

    const filteredExpenses = expenses.filter(expense => {

        return filter === "All" || expense.category === filter;

    });

    filteredExpenses.forEach((expense, index) => {

        total += Number(expense.amount);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.title}</td>
            <td>${expense.category}</td>
            <td>₹${expense.amount}</td>
            <td>${expense.date}</td>
            <td>
                <button class="delete-btn" onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        `;

        expenseList.appendChild(row);

    });

    totalAmount.textContent = `₹${total}`;

}

// ==============================
// Add Expense
// ==============================

addExpenseBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const amount = amountInput.value;
    const date = dateInput.value;

    if (
        title === "" ||
        category === "" ||
        amount === "" ||
        date === ""
    ) {

        alert("Please fill all the fields.");

        return;

    }

    if (amount <= 0) {

        alert("Amount must be greater than zero.");

        return;

    }

    const expense = {

        title,
        category,
        amount,
        date

    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses(filterCategory.value);

    // Clear Inputs

    titleInput.value = "";
    categoryInput.value = "";
    amountInput.value = "";
    dateInput.value = "";

});

// ==============================
// Delete Expense
// ==============================

function deleteExpense(index) {

    if (confirm("Delete this expense?")) {

        expenses.splice(index, 1);

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

        displayExpenses(filterCategory.value);

    }

}

// ==============================
// Filter
// ==============================

filterCategory.addEventListener("change", () => {

    displayExpenses(filterCategory.value);

});

// ==============================
// Initial Load
// ==============================

displayExpenses();