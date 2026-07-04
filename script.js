const btn = document.getElementById("btn");
const message = document.getElementById("message");
const score = document.getElementById("score");

let count = 0;

const messages = [
    "😒 I told you not to click!",
    "🤨 Seriously?",
    "😂 You just can't stop!",
    "🙄 Again??",
    "😑 Last warning...",
    "🏃 Catch me if you can!",
    "🤣 Nice try!",
    "😈 Too slow!",
    "👀 I'm watching you...",
    "💀 Give up already!",
    "🔥 You're getting close!",
    "😂 Still clicking?",
    "🤯 Impossible!",
    "🎯 Almost there!",
    "🚀 Faster!",
    "😵 I'm getting tired!",
    "😤 You never listen!",
    "🎉 Wow... you're persistent!",
    "🏆 One more click!",
    "👑 LEGEND!"
];

const colors = [
    "#1abc9c",
    "#3498db",
    "#9b59b6",
    "#e74c3c",
    "#f39c12",
    "#2ecc71",
    "#e91e63",
    "#34495e"
];

btn.addEventListener("click", () => {

    count++;

    score.innerText = "Score : " + count;

    message.innerText = messages[(count - 1) % messages.length];

    document.body.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.classList.add("shake");

    setTimeout(() => {
        document.body.classList.remove("shake");
    }, 250);

    if (count >= 5 && count < 20) {

        let x = Math.random() * (window.innerWidth - 180);
        let y = Math.random() * (window.innerHeight - 80);

        btn.style.left = x + "px";
        btn.style.top = y + "px";
    }

    if (count === 20) {

        document.body.innerHTML = `
        <div class="win">
            <h1>🏆 YOU WIN!</h1>
            <h2>Professional Button Hunter 😂</h2>
            <h3>Final Score : ${count}</h3>
            <button onclick="location.reload()">
                🔄 Play Again
            </button>
        </div>
        `;
    }

});

btn.addEventListener("mouseover", () => {

    if (count >= 5 && count < 20) {

        const currentX = btn.offsetLeft;
const currentY = btn.offsetTop;

// Sirf 120px ke andar hi move karega
let x = currentX + (Math.random() * 240 - 120);
let y = currentY + (Math.random() * 240 - 120);

// Screen ke bahar na jaye
x = Math.max(0, Math.min(x, window.innerWidth - btn.offsetWidth));
y = Math.max(0, Math.min(y, window.innerHeight - btn.offsetHeight));

btn.style.left = x + "px";
btn.style.top = y + "px";
    }

});