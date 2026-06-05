let count = 0;

const counterDisplay = document.getElementById('counter');
const resetBtn = document.getElementById('resetBtn');

function randomColor() {
    return `hsl(${Math.floor(Math.random() * 360)}, 80%, 60%)`;
}

function increaseCount() {
    count++;
    counterDisplay.textContent = count;

    // Đổi màu ngẫu nhiên
    counterDisplay.style.color = randomColor();

    // Hiệu ứng phóng to
    counterDisplay.style.transform = "scale(1.2)";

    setTimeout(() => {
        counterDisplay.style.transform = "scale(1)";
    }, 100);
}

// Chạm bất kỳ đâu trên màn hình
document.addEventListener('pointerdown', (e) => {
    if (e.target.id !== 'resetBtn') {
        increaseCount();
    }
});

// Reset
resetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    count = 0;
    counterDisplay.textContent = count;
});
