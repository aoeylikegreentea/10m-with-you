const questions = [
  {
    q: "เค้าชอบกินน้ำอะไร",
    a: "ชาเขียว",
    gif: "img/gif1.gif"
  },
  {
    q: "ใครมีใจให้ก่อน",
    a: "เธอ",
    gif: "img/gif2.gif"
  },
  {
    q: "ตั้งแต่เริ่มคบกันเที่ยวด้วยกันครั้งแรกที่ไหน",
    a: "หาดบางสัก",
    gif: "img/gif3.gif"
  },
  {
    q: "ใครขี้แงสุด",
    a: "เธอ",
    gif: "img/gif4.gif"
  },
  {
    q: "เธอรักใครระหว่างกากพร้าวกับเค้า",
    a: "เธอ",
    gif: "img/gif5.gif"
  }
];

let current =
Number(localStorage.getItem("current")) || 0;

const question =
document.getElementById("question");

const questionGif =
document.getElementById("question-gif");

const answer =
document.getElementById("answer");

const statusText =
document.getElementById("status");

const pieces =
document.querySelectorAll(".piece");

function loadQuestion(){

  question.innerText =
  questions[current].q;

  // โหลด GIF ของแต่ละด่าน
  questionGif.src =
  questions[current].gif;

  // รี animation ทุกครั้ง
  questionGif.style.animation = "none";
  questionGif.offsetHeight;
  questionGif.style.animation = "fade .5s";

  // progress
  pieces.forEach((p,index)=>{

    if(index < current){

      p.classList.add("active");

    }else{

      p.classList.remove("active");

    }

  });

}

loadQuestion();

function checkAnswer(){

  if(
    answer.value.trim()
    === questions[current].a
  ){

    pieces[current]
    .classList.add("active");

    current++;

    localStorage.setItem(
      "current",
      current
    );

    statusText.innerText =
    "ถูกงับแฟน";

    statusText.style.color =
    "#8E6E53";

    if(current >= questions.length){

      setTimeout(()=>{

        window.location.href =
        "reward.html";

      },1000);

    }else{

      setTimeout(()=>{

        loadQuestion();

        answer.value = "";

        statusText.innerText = "";

      },1000);

    }

  }else{

    statusText.innerText =
    "ผิดเว้ย";

    statusText.style.color =
    "#C46A6A";

  }

}