
const ids = [
    "opening", "purchase", "sales", "stock",
    "expense", "rent", "salary", "members",
    "cash", "phonepe", "cashExpense", "due",
    "hand", "owner", "bankPhone", "ravi",
    "bankOpening", "bankPurchase", "charges"
];

function val(id) {
    return Number(document.getElementById(id).value) || 0;
}

function money(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function show(id, amount) {
    document.getElementById(id).textContent = money(amount);
}

function calculate() {

    // Transaction
    let capital = val("opening") + val("purchase");

    let total = val("sales") + val("stock");

    let saving = total - capital;

    // Profit
    let profit = saving
        - val("expense")
        - val("rent")
        - val("salary");

    let members = val("members");

    let share = members > 0 ? profit / members : 0;

    // Cash Collection
    let cashTotal =
        val("cash") +
        val("phonepe") +
        val("cashExpense") +
        val("due") +
        val("hand");

    let difference = cashTotal - val("sales");

    // Bank
    let deposit =
        val("owner") +
        val("bankPhone") +
        val("ravi") +
        val("bankOpening");

    let balance =
        deposit -
        val("bankPurchase") -
        val("charges");

    // Display Transaction
    show("capital", capital);
    show("totalStock", total);
    show("saving", saving);

    // Display Profit
    show("profit", profit);
    show("share", share);

    // Display Cash
    show("cashTotal", cashTotal);
    show("difference", difference);

    // Display Bank
    show("deposit", deposit);
    show("balance", balance);

    // Dashboard
    show("openingView", val("opening"));
    show("salesView", val("sales"));
    show("savingView", saving);
    show("profitView", profit);

    // Warning
    let warning = document.getElementById("warning");

    if (difference === 0) {
        warning.textContent = "ಲೆಕ್ಕ ಸರಿಹೊಂದಿದೆ";
        warning.style.color = "green";
    } else {
        warning.textContent =
            "ಲೆಕ್ಕದಲ್ಲಿ ವ್ಯತ್ಯಾಸ: " + money(difference);

        warning.style.color = "red";
    }
}

// Export CSV
function exportCSV() {

    calculate();

    let rows = [
        ["SAI SOCIAL CLUB"],
        ["Transaction Report November 2026"],
        ["Details", "Amount"],
        ["Opening Balance", val("opening")],
        ["Purchase", val("purchase")],
        ["Sales", val("sales")],
        ["Stock", val("stock")],
        ["Saving", val("sales") + val("stock")
            - val("opening") - val("purchase")],
        ["Other Expenses", val("expense")],
        ["Rent", val("rent")],
        ["Salary", val("salary")],
        ["Net Profit",
            val("sales") + val("stock")
            - val("opening") - val("purchase")
            - val("expense") - val("rent") - val("salary")
        ],
        ["Members", val("members")]
    ];

    let csv = "\uFEFF" +
        rows.map(row => row.join(",")).join("\n");

    let blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "Sai_Social_Club_Report.csv";

    link.click();

    URL.revokeObjectURL(link.href);
}

// Automatic Calculation
ids.forEach(id => {

    document.getElementById(id)
        .addEventListener("input", calculate);

});

calculate();
