// --- 1. SELECT ELEMENTS ---
const billAmountInput = document.querySelector('#billAmount');
const numberOfPeopleInput = document.querySelector('#numberOfPeople');
const tipPerPersonDisplay = document.querySelector('#tip-per-person');
const totalPerPersonDisplay = document.querySelector('#total-per-person');
const tipButtons = document.querySelectorAll('.tip-button');

// --- 2. GLOBAL VARIABLES ---
let billValue = 0.0;
let peopleValue = 1;
let tipValue = 0.15; // Default 15% tip

// --- 3. EVENT LISTENERS ---

// Listen for input on the bill amount
billAmountInput.addEventListener('input', () => {
  billValue = parseFloat(billAmountInput.value);
  calculateTip();
});

// Listen for input on the number of people
numberOfPeopleInput.addEventListener('input', () => {
  peopleValue = parseFloat(numberOfPeopleInput.value);
  calculateTip();
});

// Listen for clicks on the tip buttons
tipButtons.forEach(button => {
  button.addEventListener('click', (event) => {
    // Remove active class from all buttons
    tipButtons.forEach(btn => {
      btn.classList.remove('active');
    });
    // Add active class to the clicked button
    event.target.classList.add('active');

    // Update the global tip value
    tipValue = parseFloat(event.target.innerText) / 100;
    calculateTip();
  });
});

// --- 4. CALCULATION FUNCTION ---
function calculateTip() {
  // Guard clause for division by zero
  if (peopleValue < 1) {
    return;
  }
  
  const tipAmount = billValue * tipValue;
  const totalAmount = billValue + tipAmount;
  
  const tipPerPerson = tipAmount / peopleValue;
  const totalPerPerson = totalAmount / peopleValue;

  // Display the results
  tipPerPersonDisplay.innerText = `$${tipPerPerson.toFixed(2)}`;
  totalPerPersonDisplay.innerText = `$${totalPerPerson.toFixed(2)}`;
}