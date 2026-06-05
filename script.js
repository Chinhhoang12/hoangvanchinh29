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

    setTimeout(function () {
        counterDisplay.style.transform = "scale(1)";
    }, 100);
}

let lastTouchTime = 0;

// Hỗ trợ iPhone / Android
document.addEventListener(
    'touchstart',
    function (e) {
        lastTouchTime = Date.now();

        if (e.target.id !== 'resetBtn') {
            increaseCount();
        }
    },
    { passive: true }
);

// Hỗ trợ PC, tránh tăng 2 lần sau touch
document.addEventListener('click', function (e) {
    if (Date.now() - lastTouchTime < 500) {
        return;
    }

    if (e.target.id !== 'resetBtn') {
        increaseCount();
    }
});

// Reset
resetBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    count = 0;
    counterDisplay.textContent = count;
});
