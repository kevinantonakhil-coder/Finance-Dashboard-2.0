const DAILY_BUDGET_KEY = "dailyBudget";
const NOTES_KEY = "financeTrackerNotes";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function getDailyBudget() {
  return Number(localStorage.getItem(DAILY_BUDGET_KEY)) || 0;
}

function getTodayExpenses() {
  const today = getTodayDate();

  return transactions
    .filter((transaction) => {
      return transaction.type === "expense" && transaction.date === today;
    })
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);
}

function updateDashboard() {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 6);

  const currentCash = transactions.reduce((total, transaction) => {
    return transaction.type === "income"
      ? total + transaction.amount
      : total - Math.abs(transaction.amount);
  }, 0);

  const weeklySpending = transactions
    .filter((transaction) => {
      const transactionDate = new Date(`${transaction.date}T00:00:00`);

      return (
        transaction.type === "expense" &&
        transactionDate >= sevenDaysAgo &&
        transactionDate <= today
      );
    })
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  const currentMonth = getTodayDate().slice(0, 7);

  const monthlyIncome = transactions
    .filter((transaction) => {
      return (
        transaction.type === "income" &&
        transaction.date.startsWith(currentMonth)
      );
    })
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlyExpenses = transactions
    .filter((transaction) => {
      return (
        transaction.type === "expense" &&
        transaction.date.startsWith(currentMonth)
      );
    })
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  document.getElementById("current-cash").textContent =
    `$${currentCash.toFixed(2)}`;

  document.getElementById("weekly-spending").textContent =
    `$${weeklySpending.toFixed(2)}`;

  document.getElementById("monthly-income").textContent =
    `$${monthlyIncome.toFixed(2)}`;

  document.getElementById("monthly-expenses").textContent =
    `$${monthlyExpenses.toFixed(2)}`;

  updateBudgetStatus();
}

function updateBudgetStatus() {
  const budget = getDailyBudget();
  const status = document.getElementById("daily-budget-status");

  if (!budget) {
    status.textContent = "No daily budget set.";
    return;
  }

  const spentToday = getTodayExpenses();
  const remaining = budget - spentToday;

  if (remaining < 0) {
    status.textContent =
      `Budget exceeded by $${Math.abs(remaining).toFixed(2)} today.`;
  } else {
    status.textContent =
      `$${remaining.toFixed(2)} remaining from your $${budget.toFixed(2)} daily budget.`;
  }
}

function checkDailyBudget() {
  const budget = getDailyBudget();

  if (!budget) {
    return;
  }

  const spentToday = getTodayExpenses();

  if (spentToday > budget) {
    alert(
      `Daily budget warning: you spent $${spentToday.toFixed(2)} today, which exceeds your $${budget.toFixed(2)} budget.`
    );
  }
}

document.getElementById("save-budget-button").addEventListener("click", () => {
  const budgetInput = document.getElementById("daily-budget-input");
  const budget = Number(budgetInput.value);

  if (!budget || budget <= 0) {
    alert("Enter a daily budget greater than 0.");
    return;
  }

  localStorage.setItem(DAILY_BUDGET_KEY, budget);
  budgetInput.value = "";
  updateDashboard();
});

document.getElementById("clear-budget-button").addEventListener("click", () => {
  localStorage.removeItem(DAILY_BUDGET_KEY);
  updateDashboard();
});

document.getElementById("save-notes-button").addEventListener("click", () => {
  const notes = document.getElementById("notes-input").value;

  localStorage.setItem(NOTES_KEY, notes);
  document.getElementById("notes-status").textContent = "Notes saved.";
});

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("notes-input").value =
    localStorage.getItem(NOTES_KEY) || "";

  updateDashboard();
});