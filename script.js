let count = 0;
const counterDisplay = document.getElementById('counter');
const touchBtn = document.getElementById('touchBtn');
const resetBtn = document.getElementById('resetBtn');

touchBtn.addEventListener('touchstart', () => {
    count++;
    counterDisplay.textContent = count;
});

touchBtn.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
});

resetBtn.addEventListener('click', () => {
    count = 0;
    counterDisplay.textContent = count;
});
