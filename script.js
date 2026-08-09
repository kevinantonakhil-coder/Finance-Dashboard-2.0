const transactionForm = document.getElementById("add-transaction-form");

const descriptionInput = document.getElementById("description-input");
const amountInput = document.getElementById("amount-input");
const typeInput = document.getElementById("type-input");
const categoryInput = document.getElementById("category-input");
const dateInput = document.getElementById("date-input");

function getFormDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function resetTransactionForm() {
  transactionForm.reset();
  dateInput.value = getFormDate();

  delete transactionForm.dataset.editingId;

  document.getElementById("transaction-form-title").textContent =
    "Add Transaction";

  document.getElementById("transaction-submit-button").textContent =
    "Add Transaction";

  document.getElementById("cancel-edit-button").hidden = true;
}

transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!description) {
    alert("Please enter a description.");
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    alert("Please enter a valid amount greater than 0.");
    return;
  }

  if (!type) {
    alert("Please select a transaction type.");
    return;
  }

  if (!category) {
    alert("Please select a category.");
    return;
  }

  if (!date) {
    alert("Please select a date.");
    return;
  }

  const transaction = {
    description,
    amount,
    type,
    category,
    date
  };

  const editingId = transactionForm.dataset.editingId;

  if (editingId) {
    updateTransaction(Number(editingId), transaction);
  } else {
    addTransaction({
      id: Date.now(),
      ...transaction
    });
  }

  storage.saveTransactions(transactions);
  updateTransactionList();
  charts.renderCharts(transactions);
  updateDashboard();
  updateInsights();
  checkDailyBudget();

  resetTransactionForm();
});

document
  .getElementById("cancel-edit-button")
  .addEventListener("click", resetTransactionForm);

document.addEventListener("DOMContentLoaded", () => {
  transactions = storage.loadTransactions();

  transactions.forEach((transaction, index) => {
    if (!transaction.id) {
      transaction.id = Date.now() + index;
    }
  });

  storage.saveTransactions(transactions);

  updateTransactionList();
  charts.renderCharts(transactions);
  updateDashboard();
  updateInsights();

  dateInput.value = getFormDate();
});