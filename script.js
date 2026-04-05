// Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

// Scroll reveal
window.addEventListener("scroll", function() {
    let reveals = document.querySelectorAll(".reveal");
    for (let el of reveals) {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;
        if(elementTop < windowHeight - 100) el.classList.add("active");
    }
});

// Fake server status
function checkStatus() {
    let status = Math.random() > 0.2 ? "Online ✅" : "Offline ❌";
    document.getElementById("serverStatus").innerText = status;
}
checkStatus();

// Copy IP button
function copyIP() {
    navigator.clipboard.writeText("play.myserver.com");
    let msg = document.getElementById("copiedMessage");
    msg.style.display = "block";
    setTimeout(() => { msg.style.display = "none"; }, 2000);
}

// Accordion toggle for rules
let acc = document.getElementsByClassName("accordion-btn");
for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        this.classList.toggle("active");
        let panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
}