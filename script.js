const quizData = [
  { question: "Which planet is known as the Red Planet?", options: ["Saturn", "Mars", "Jupiter", "Venus"], answer: [1] },
  { question: "Who wrote the play 'Romeo and Juliet'?", options: ["Jane Austen", "William Shakespeare", "Charles Dickens", "Mark Twain"], answer: [1] },
  { question: "What is the capital city of Australia?", options: ["Canberra", "Melbourne", "Sydney", "Perth"], answer: [0] },
  { question: "Which gas do humans primarily exhale?", options: ["Carbon dioxide", "Hydrogen", "Oxygen", "Nitrogen"], answer: [0] },
  { question: "What is the largest mammal on Earth?", options: ["Giraffe", "Blue Whale", "African Elephant", "Polar Bear"], answer: [1] }
];

// Render quiz
const quizContainer = document.getElementById("quiz");

quizData.forEach((q, index) => {
  const questionDiv = document.createElement("div");
  questionDiv.className = "question";
  
  const questionText = document.createElement("h3");
  questionText.textContent = `${index + 1}. ${q.question}`;
  questionDiv.appendChild(questionText);

  const optionsList = document.createElement("ul");
  optionsList.className = "options";

  q.options.forEach((opt, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <label>
        <input type="radio" name="q${index}" value="${i}">
        ${opt}
      </label>
    `;
    optionsList.appendChild(li);
  });

  questionDiv.appendChild(optionsList);
  quizContainer.appendChild(questionDiv);
});

// Check answers
function checkAnswers() {
  let score = 0;
  quizData.forEach((q, index) => {
    const selected = document.querySelector(`input[name="q${index}"]:checked`);
    console.log(selected);
    if (selected && parseInt(selected.value) === q.answer[0]) {
      score++;
    }
  });
  document.getElementById("result").textContent = `You scored ${score} out of ${quizData.length}`;
}


let c=0;
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_ten")
    .then(res => res.json())
    .then(data => {
       
       for(joke of data){
         if(c++>=5){
           break;
         }
      newjoke=document.createElement("div");

      newjoke.innerHTML= ` <div class="joke-item">
    <div class="setup">${joke.setup}?</div>
    <div class="punchline">${joke.punchline}!</div>
  </div>
`
      document.getElementById("joke").appendChild(newjoke);
      
      
       }
    });
}

function answer(correct) {
  alert(correct ? "Correct!" : "Wrong Answer");
}
