document.addEventListener("DOMContentLoaded", () => {
    // Появление надписи и запуск конфетти
    setTimeout(() => {
        document.querySelector(".Happy__Birthday").textContent = "С ДНЕМ РОЖДЕНИЯ СЕСТРЕНКА!";
        document.querySelector(".Happy__Birthday").classList.add("show");
        startConfetti();
    }, 3800);
});

// Вечные конфетти
function startConfetti() {
    const colors = ["#ff0", "#0f0", "#0ff", "#f0f", "#ff5722", "#2196f3"];
    setInterval(() => {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        // Случайный цвет
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Случайное положение
        confetti.style.left = Math.random() * 100 + "vw";

        // Случайная длительность падения
        const fallTime = 2 + Math.random() * 3;
        confetti.style.animationDuration = fallTime + "s";

        // Размер
        const size = 5 + Math.random() * 10;
        confetti.style.width = size + "px";
        confetti.style.height = size + "px";

        document.body.appendChild(confetti);

        // Удаляем конфетти после падения
        setTimeout(() => confetti.remove(), fallTime * 1000);
    }, 100);
}