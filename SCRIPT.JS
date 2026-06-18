let questions = [
  "Tell me about yourself.",
  "What are your strengths?",
  "Why should we hire you?",
  "Explain your project experience.",
  "Where do you see yourself in 5 years?"
];

let current = 0;
let score = 0;

function startInterview() {
  current = 0;
  score = 0;
  document.getElementById("score").innerText = score;
  showQuestion();
}

function showQuestion() {
  document.getElementById("question").innerText = questions[current];
}

function nextQuestion() {
  let answer = document.getElementById("answer").value.toLowerCase();

  if (answer.length > 10) {
    score += 10; // simple logic scoring
  }

  document.getElementById("score").innerText = score;
  document.getElementById("answer").value = "";

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").innerText = "Interview Completed 🎉";
  }
}

function speakQuestion() {
  let text = document.getElementById("question").innerText;
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}