const form = document.getElementById('expense-form');
const categoryInput = document.querySelector('select[name="category"]');
const amountInput = document.getElementById('amount');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let total = 0;

// Handle form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const category = categoryInput.value;
  const amount = parseFloat(amountInput.value);

  if (!category || isNaN(amount) || amount <= 0) {
    alert('Please enter valid data.');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.innerHTML = `
    <span>${category.toUpperCase()} - ₹${amount.toFixed(2)}</span>
    <button class="delete-btn">×</button>
  `;

  expenseList.appendChild(li);
  total += amount;
  updateTotal();

  // Delete feature
  li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
    total -= amount;
    updateTotal();
  });

  // Clear inputs
  amountInput.value = '';
});

// Update total display with animation
function updateTotal() {
  totalDisplay.textContent = total.toFixed(2);
  totalDisplay.style.transition = 'transform 0.2s ease';
  totalDisplay.style.transform = 'scale(1.2)';
  setTimeout(() => totalDisplay.style.transform = 'scale(1)', 200);
}
