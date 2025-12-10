let goal = localStorage.getItem("goal") ? Number(localStorage.getItem("goal")) : 0;
let used = localStorage.getItem("used") ? Number(localStorage.getItem("used")) : 0;

function updateUI() {
    document.getElementById("goalText").innerText = goal;
    document.getElementById("usedText").innerText = used;

    let remaining = Math.max(goal - used, 0);
    document.getElementById("remainingText").innerText = remaining;

    let percent = goal ? Math.min((used / goal) * 100, 100) : 0;
    document.getElementById("progressBar").style.width = percent + "%";

    // 🌿 Humanized motivational messages
    let msg = "";

    if (goal === 0) {
        msg = "🌱 Start by setting a goal that feels right for your mind and routine.";
    } 
    else if (used === 0) {
        msg = "✨ A fresh start today! Use your time with intention and care.";
    } 
    else if (used < goal / 2) {
        msg = "💛 You're doing wonderfully. Keep your balance and breathe easy.";
    } 
    else if (used < goal) {
        msg = "🌼 You're getting close. Maybe a little rest for your eyes would feel good?";
    } 
    else {
        msg = "🌙 You've passed your goal today. It's okay — take a moment offline to recharge.";
    }

    document.getElementById("messageText").innerText = msg;
}

function setGoal() {
    let g = Number(document.getElementById("goalInput").value);
    if (g > 0) {
        goal = g;
        localStorage.setItem("goal", goal);
        updateUI();
    }
}

function addUsage() {
    let u = Number(document.getElementById("usedInput").value);
    if (u > 0) {
        used += u;
        localStorage.setItem("used", used);
        updateUI();
    }
}

updateUI();