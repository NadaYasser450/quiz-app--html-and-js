const questions = [
  {
    topice: "science",
    question: "what color is the sky?",
    possibleAnswers: ["blue", "green", "yellow"],
    correctAnswer: "blue",
  },
  {
    topice: "mach",
    question: "what is 4 + 4 ?",
    possibleAnswers: ["7", "8", "9" ,"10"],
    correctAnswer: "8",
  },
  {
    topice: "random",
    question: "what is your favourit energy drink?",
    possibleAnswers: ["ghost", "monster", "redbull"],
    correctAnswer: "ghost",
  },
];

const quizProgress = document.getElementById('quizProgress');
const quizContainer = document.getElementById('quizContainer');
const answerContainer = document.getElementById('answerContainer');
let currentQuestonIndex = 0;

function handlequestion(index) {

  //handle quiz progress section
  quizProgress.innerHTML = "";
  questions.forEach((question) => {
    quizProgress.innerHTML += "<span></span>";
  });
  let spans = document.querySelectorAll('span');
  for (let i = 0; i <= index; i++) {
    spans[i].classList.add('seen');
  }

  //topic/questoin
  questinContainer.innerHTML = `<p>${questions[index].topice}</p>
  <p>${questions[index].question}<p>
  `;
  
  //answers
  answerContainer.innerHTML = "";
  questions[index].possibleAnswers.forEach((answer) => {
    answerContainer.innerHTML += `<button>${answer}</button>`;
  });
  let answers = document.querySelectorAll('button');
  answers.forEach(answer => {
    answer.addEventListener('click', e => {
      if(e.target.textContent === questions[index].correctAnswer){
        console.log("currect");
      } else {
        console.log('wrong')
      }
      if (currentQuestonIndex === questions.length - 1) {
        currentQuestonIndex = 0;
      } else {
        currentQuestonIndex++;
      }
      handlequestion(currentQuestonIndex);
    })
  })
}

handlequestion(currentQuestonIndex);