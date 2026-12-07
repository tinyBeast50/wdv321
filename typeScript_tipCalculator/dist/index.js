const billAmount = document.getElementById("billAmount");
const tipPercentage = document.getElementById("tipPercentage");
const calculateButton = document.getElementById("calculateButton");
const result = document.getElementById("result");

calculateButton.addEventListener("click", () => {
    
    const bill = Number(billAmount.value);
    const percentage = Number(tipPercentage.value);
    if (bill <= 0 || !Number.isFinite(bill)) {
        result.textContent = "Please enter a valid bill amount.";
        return;
    }
    const tip = bill * (percentage / 100);
    result.textContent = `Your tip amount is: $${tip.toFixed(2)}`;
});
export {};
//# sourceMappingURL=index.js.map