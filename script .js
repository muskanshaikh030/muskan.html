// Smooth scroll
function scrollToSection(id) {
document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}


// Quiz Logic
const answers = { q1: "C", q2: "B" };


document.querySelectorAll(".option").forEach(option => {
option.addEventListener("click", () => {
option.parentElement.querySelectorAll(".option")
.forEach(o => o.classList.remove("selected"));
option.classList.add("selected");
});
});


function submitQuiz() {
let selected = document.querySelectorAll(".option.selected");
let score = 0;


if (selected[0]?.dataset.val === "C") score++;
if (selected[1]?.dataset.val === "B") score++;


document.getElementById("quizResult").innerHTML = `Your Score: <b>${score}/2</b>`;
}