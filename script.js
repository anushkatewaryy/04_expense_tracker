document.addEventListener('DOMContentLoaded', () => {
   const expenseForm = document.getElementById("expense-form")
   const expenseNameInput = document.getElementById("expense-name")
   const expenseAmountInput = document.getElementById("expense-amount")
   const expenseList = document.getElementById("expense-list")
   const totalAmountDisplay = document.getElementById("total")

    let expenses = JSON.parse(localStorage.getItem('expenses')) || []
    renderExpenses()
    let totalAmount = calculateTotal()

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault()
        const name = expenseNameInput.value.trim()
        const amount = parseFloat(expenseAmountInput.value.trim())

        if (amount > 0 && name !== "" && !isNaN(amount)) {
            const newExpense = {   //obj structure to be pushed in expenses
                id : Date.now(),
                name : name,
                amount : amount
            }
            expenses.push(newExpense)
            saveExpensesToLocal()
            renderExpenses()
            updateTotal()

            //clear the input
            expenseAmountInput.value = ""
            expenseNameInput.value = ""
        }
    })

    function renderExpenses() {
        expenseList.innerHTML = ""
        expenses.forEach(expense => {
            const li = document.createElement('li')
            li.innerHTML = `
            ${expense.name} - $${expense.amount}
            <button data-id = "${expense.id}"> Delete </button>`
            expenseList.appendChild(li)
        })
    }

    function calculateTotal () {
        return expenses.reduce((sum ,  expense) => (sum + expense.amount) , 0)
    }
    function saveExpensesToLocal() {
        localStorage.setItem("expenses", JSON.stringify(expenses))
    }

    function updateTotal () {
        totalAmount = calculateTotal();
        totalAmountDisplay.textContent = totalAmount.toFixed(2);
    }

    expenseList.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const expenseId = parseInt(e.target.getAttribute("data-id"));
    expenses = expenses.filter((expense) => expense.id !== expenseId);

    saveExpensesTolocal();
    renderExpenses();
    updateTotal();
  }
});
})