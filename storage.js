const storage = {
  saveTransactions(transactions) {
    localStorage.setItem(
      "financeTrackerTransactions",
      JSON.stringify(transactions)
    );
  },

  loadTransactions() {
    const savedTransactions = localStorage.getItem(
      "financeTrackerTransactions"
    );

    if (!savedTransactions) {
      return [];
    }

    try {
      const transactions = JSON.parse(savedTransactions);

      return Array.isArray(transactions) ? transactions : [];
    } catch (error) {
      console.error("Could not load saved transactions:", error);
      return [];
    }
  }
};