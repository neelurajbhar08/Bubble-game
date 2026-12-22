
 
 let timer = 30;
  let num = 0;
  let showScore = 0;

 function makeBubble() {
  let bubble = "";
for(let i=1; i<=91; i++) {
let nm = Math.floor(Math.random()*10);
bubble += `<div class="bubble">${nm}</div>`;
}
document.querySelector("#pannel").innerHTML = bubble; 
 } 

function setTimer() {
   const timeint = setInterval( function() {
    if (timer > 0) {
    timer--;
    document.querySelector("#timeval").textContent = timer;
    }
    else {
      clearInterval(timeint);
      document.querySelector("#pannel").innerHTML = `<h1> GAME  OVER</h1>`;
    }
  },1000);
}

function setHit() {
 num = Math.floor(Math.random()*10);
  document.querySelector("#hitval").textContent = num;
}

function setScore() {
   showScore += 10;
  document.querySelector("#scoreval").textContent = showScore;
}

const click = new Audio("bclick.mp3");
 document.querySelector("#pannel").
  addEventListener("click", function(a) {
    click.play();
     let clickNum = Number(a.target.textContent);
      if(clickNum === num) {
       setScore();
       makeBubble();
       setHit();    
  }
  });
setTimer();
makeBubble();
setHit();

