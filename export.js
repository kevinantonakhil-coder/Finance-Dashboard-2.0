function getLocalDateString() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function escapeCsvValue(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function downloadCsv(fileName, rows) {
  const csvContent = rows
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\n");

  const file = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;"
  });

  const downloadUrl = URL.createObjectURL(file);
  const downloadLink = document.createElement("a");

  downloadLink.href = downloadUrl;
  downloadLink.download = fileName;

  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  URL.revokeObjectURL(downloadUrl);
}

function exportAllTransactions() {
  if (transactions.length === 0) {
    alert("There are no transactions to export.");
    return;
  }

  const rows = [
    ["Description", "Amount", "Type", "Category", "Date"]
  ];

  transactions.forEach((transaction) => {
    rows.push([
      transaction.description,
      transaction.amount.toFixed(2),
      transaction.type,
      transaction.category,
      transaction.date
    ]);
  });

  downloadCsv("all-finance-transactions.csv", rows);
}

function downloadTodaysFinanceReport() {
  const today = getLocalDateString();

  const todaysTransactions = transactions.filter((transaction) => {
    return transaction.date === today;
  });

  const todayIncome = todaysTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const todayExpenses = todaysTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);

  const netChange = todayIncome - todayExpenses;

  const rows = [
    ["Finance Tracker 2.0 — Daily Report"],
    ["Report Date", today],
    [],
    ["Today's Income", `$${todayIncome.toFixed(2)}`],
    ["Today's Expenses", `$${todayExpenses.toFixed(2)}`],
    ["Today's Net Change", `$${netChange.toFixed(2)}`],
    ["Transactions Today", todaysTransactions.length],
    [],
    ["Description", "Amount", "Type", "Category", "Date"]
  ];

  if (todaysTransactions.length === 0) {
    rows.push(["No transactions were added today."]);
  } else {
    todaysTransactions.forEach((transaction) => {
      rows.push([
        transaction.description,
        `$${Math.abs(transaction.amount).toFixed(2)}`,
        transaction.type,
        transaction.category,
        transaction.date
      ]);
    });
  }

  downloadCsv(`finance-report-${today}.csv`, rows);
}

const exportAllButton = document.getElementById(
  "export-transactions-button"
);

const todaysReportButton = document.getElementById(
  "download-todays-report-button"
);

if (exportAllButton) {
  exportAllButton.addEventListener("click", exportAllTransactions);
}

if (todaysReportButton) {
  todaysReportButton.addEventListener(
    "click",
    downloadTodaysFinanceReport
  );
}