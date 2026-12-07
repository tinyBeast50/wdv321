const billAmount = document.getElementById("billAmount") as HTMLInputElement;
const tipPercentage = document.getElementById("tipPercentage") as HTMLSelectElement;
const calculateButton = document.getElementById("calculateButton") as HTMLButtonElement;
const result=document.getElementById("result")as HTMLParagraphElement;

calculateButton.addEventListener("click", () => {
    

    const bill: number=Number(billAmount.value);
    const percentage: number=Number(tipPercentage.value);

    if(bill <= 0 || !Number.isFinite(bill)) {
        result.textContent = "Please enter a valid bill amount.";
        return;
    }

    const tip: number= bill *(percentage / 100);

  result.textContent =  `Your tip amount is: $${tip.toFixed(2)}`;
});