let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;

    if (desc && amount && category) {
        transactions.push({ desc, amount, type, category });
        saveTransactions();
        clearInputs();
        displayTransactions();
        displaySummary();
        displayCategorySummary();
    } else {
        alert("Please fill all fields");
    }
}

function clearInputs() {
    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
}

function displayTransactions() {
    const tbody = document.querySelector("#transactionTable tbody");
    tbody.innerHTML = "";

    transactions.forEach(t => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${t.desc}</td>
            <td>₹${t.amount}</td>
            <td>${t.type}</td>
            <td>${t.category}</td>
        `;
        tbody.appendChild(row);
    });
}

function displaySummary() {
    let income = 0, expense = 0;

    transactions.forEach(t => {
        if (t.type === "income") income += t.amount;
        else expense += t.amount;
    });

    document.getElementById("totalIncome").innerText = `Total Income: ₹${income}`;
    document.getElementById("totalExpense").innerText = `Total Expense: ₹${expense}`;
    document.getElementById("balance").innerText = `Balance: ₹${income - expense}`;
}

function displayCategorySummary() {
    const categoryTotals = {};
    transactions.forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    const list = document.getElementById("categoryList");
    list.innerHTML = "";

    for (let cat in categoryTotals) {
        const li = document.createElement("li");
        li.textContent = `${cat} : ₹${categoryTotals[cat]}`;
        list.appendChild(li);
    }
}

displayTransactions();
displaySummary();
displayCategorySummary();