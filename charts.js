const charts = {
    renderCharts: function(transactions) {
        let totalIncome = 0;
        let totalExpenses = 0;

        transactions.forEach(transaction => {
            if (transaction.type === "income") {
                totalIncome += transaction.amount;
            } else if (transaction.type === "expense") {
                totalExpenses += Math.abs(transaction.amount);
            }
        });

        const balance = totalIncome - totalExpenses;

        const incomeChart = document.getElementById("income-chart");
        const expenseChart = document.getElementById("expense-chart");
        const balanceChart = document.getElementById("balance-chart");

        if (incomeChart) {
            incomeChart.innerHTML = `Income: $${totalIncome.toFixed(2)}`;
        }

        if (expenseChart) {
            expenseChart.innerHTML = `Expenses: $${totalExpenses.toFixed(2)}`;
        }

        if (balanceChart) {
            balanceChart.innerHTML = `Balance: $${balance.toFixed(2)}`;
        }
    }
};