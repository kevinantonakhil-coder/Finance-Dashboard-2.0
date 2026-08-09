function updateInsights() {
  const currentMonth = getLocalDateString().slice(0, 7);

  const monthlyTransactions = transactions.filter((transaction) => {
    return transaction.date.startsWith(currentMonth);
  });

  const monthlyIncome = monthlyTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const monthlyExpenses = monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  const categoryTotals = {};

  monthlyTransactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      const category = transaction.category;

      if (!categoryTotals[category]) {
        categoryTotals[category] = 0;
      }

      categoryTotals[category] += Math.abs(transaction.amount);
    });

  const sortedCategories = Object.entries(categoryTotals).sort(
    (firstCategory, secondCategory) => secondCategory[1] - firstCategory[1]
  );

  document.getElementById("insight-income").textContent =
    `$${monthlyIncome.toFixed(2)}`;

  document.getElementById("insight-expenses").textContent =
    `$${monthlyExpenses.toFixed(2)}`;

  document.getElementById("insight-transaction-count").textContent =
    monthlyTransactions.length;

  document.getElementById("insight-top-category").textContent =
    sortedCategories.length > 0
      ? sortedCategories[0][0]
      : "No expenses yet";

  renderCategoryChart(sortedCategories);
}

function renderCategoryChart(sortedCategories) {
  const chart = document.getElementById("category-chart");

  chart.innerHTML = "";

  if (sortedCategories.length === 0) {
    chart.innerHTML = "<p>No expense data for this month yet.</p>";
    return;
  }

  const largestAmount = sortedCategories[0][1];

  sortedCategories.forEach(([category, amount]) => {
    const categoryRow = document.createElement("div");
    categoryRow.className = "category-bar-row";

    const categoryInfo = document.createElement("div");
    categoryInfo.className = "category-bar-info";

    const categoryName = document.createElement("span");
    categoryName.textContent = category;

    const categoryAmount = document.createElement("strong");
    categoryAmount.textContent = `$${amount.toFixed(2)}`;

    categoryInfo.appendChild(categoryName);
    categoryInfo.appendChild(categoryAmount);

    const barBackground = document.createElement("div");
    barBackground.className = "category-bar-background";

    const bar = document.createElement("div");
    bar.className = "category-bar";
    bar.style.width = `${(amount / largestAmount) * 100}%`;

    barBackground.appendChild(bar);

    categoryRow.appendChild(categoryInfo);
    categoryRow.appendChild(barBackground);

    chart.appendChild(categoryRow);
  });
}