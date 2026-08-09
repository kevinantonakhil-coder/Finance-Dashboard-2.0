let transactions = [];

function addTransaction(transaction) {
  if (!transaction.id) {
    transaction.id = Date.now();
  }

  transactions.push(transaction);
}

function updateTransaction(id, updatedTransaction) {
  const transactionIndex = transactions.findIndex(
    (transaction) => transaction.id === id
  );

  if (transactionIndex === -1) {
    return;
  }

  transactions[transactionIndex] = {
    ...transactions[transactionIndex],
    ...updatedTransaction,
    id
  };
}

function deleteTransaction(id) {
  const shouldDelete = confirm("Delete this transaction?");

  if (!shouldDelete) {
    return;
  }

  transactions = transactions.filter(
    (transaction) => transaction.id !== id
  );

  storage.saveTransactions(transactions);
  updateTransactionList();
  charts.renderCharts(transactions);
  updateDashboard();
  updateInsights();
}

function startEditing(id) {
  const transaction = transactions.find(
    (transaction) => transaction.id === id
  );

  if (!transaction) {
    return;
  }

  const transactionForm = document.getElementById("add-transaction-form");

  document.getElementById("description-input").value = transaction.description;
  document.getElementById("amount-input").value = transaction.amount;
  document.getElementById("type-input").value = transaction.type;
  document.getElementById("category-input").value = transaction.category;
  document.getElementById("date-input").value = transaction.date;

  transactionForm.dataset.editingId = transaction.id;

  document.getElementById("transaction-form-title").textContent =
    "Edit Transaction";

  document.getElementById("transaction-submit-button").textContent =
    "Save Changes";

  document.getElementById("cancel-edit-button").hidden = false;

  transactionForm.scrollIntoView({ behavior: "smooth" });
}

function renderTransactions(transactionList = transactions) {
  const transactionListElement = document.getElementById("transaction-list");

  transactionListElement.innerHTML = "";

  if (transactionList.length === 0) {
    transactionListElement.innerHTML =
      "<p>No transactions found. Add one above.</p>";
    return;
  }

  transactionList.forEach((transaction) => {
    const transactionCard = document.createElement("div");

    transactionCard.className = "transaction-card";

    transactionCard.innerHTML = `
      <div>
        <strong>${transaction.description}</strong>
        <p>${transaction.category} • ${transaction.date}</p>
      </div>

      <div>
        <span>
          ${transaction.type === "income" ? "+" : "-"}$${Math.abs(transaction.amount).toFixed(2)}
        </span>

        <button type="button" onclick="startEditing(${transaction.id})">
          Edit
        </button>

        <button type="button" onclick="deleteTransaction(${transaction.id})">
          Delete
        </button>
      </div>
    `;

    transactionListElement.appendChild(transactionCard);
  });
}

function calculateBalance() {
  let totalIncome = 0;
  let totalExpenses = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else if (transaction.type === "expense") {
      totalExpenses += Math.abs(transaction.amount);
    }
  });

  return totalIncome - totalExpenses;
}

function sortTransactions(transactionList) {
  const sortOption = document.getElementById("sort-transactions").value;

  return [...transactionList].sort((a, b) => {
    if (sortOption === "newest") {
      return new Date(b.date) - new Date(a.date);
    }

    if (sortOption === "oldest") {
      return new Date(a.date) - new Date(b.date);
    }

    if (sortOption === "highest") {
      return Math.abs(b.amount) - Math.abs(a.amount);
    }

    if (sortOption === "lowest") {
      return Math.abs(a.amount) - Math.abs(b.amount);
    }

    return 0;
  });
}

function updateTransactionList() {
  const search = document.getElementById("search-input").value.toLowerCase();
  const typeFilter = document.getElementById("filter-type").value;
  const categoryFilter = document.getElementById("filter-category").value;

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(search);

    const matchesType =
      typeFilter === "all" || transaction.type === typeFilter;

    const matchesCategory =
      categoryFilter === "all" || transaction.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  renderTransactions(sortTransactions(filteredTransactions));
}

document
  .getElementById("search-input")
  .addEventListener("input", updateTransactionList);

document
  .getElementById("filter-type")
  .addEventListener("change", updateTransactionList);

document
  .getElementById("filter-category")
  .addEventListener("change", updateTransactionList);

document
  .getElementById("sort-transactions")
  .addEventListener("change", updateTransactionList);