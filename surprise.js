// Buttons & Question
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');

// ✅ Yes Button Grow
function growButton(btn, increment = 0.2) {
  let scale = parseFloat(btn.dataset.scale || 1);
  scale += increment;
  btn.dataset.scale = scale;
  btn.style.transform = `scale(${scale})`;
}

// ✅ No Button Move
function makeButtonMove(buttonId) {
    const btn = document.getElementById(buttonId);
  
    btn.addEventListener("mouseover", function () {
  
      // Get button size
      const btnWidth = btn.offsetWidth;
      const btnHeight = btn.offsetHeight;
  
      // Set boundaries (leave 20px padding from edges)
      const maxX = window.innerWidth - btnWidth - 10;
      const maxY = window.innerHeight - btnHeight - 10;
  
      // Random position within boundaries
      const randomX = Math.floor(Math.random() * maxX);
      const randomY = Math.floor(Math.random() * maxY);
  
      btn.style.position = "fixed";
      btn.style.left = randomX + "px";
      btn.style.top = randomY + "px";
    });
  }

// Apply moving to 1st question No button
makeButtonMove("noBtn");

// Q1 Yes Button Click
yesBtn.addEventListener('click', () => {
  growButton(yesBtn);
  document.getElementById('firstOptions').style.display = 'none';
  showSecondQuestion();
});

// Q2 Input Days
function showSecondQuestion() {
  question.innerText = "How many days have gone since our love started?";
  const container = document.querySelector('.container');
  const inputDiv = document.createElement('div');
  inputDiv.id = 'secondQuestion';
  inputDiv.classList.add('fade-in');
  inputDiv.innerHTML = `
    <input type="number" id="daysInput" placeholder="Enter number of days" />
    <button id="submitDays">Submit ⏰</button>
  `;
  container.appendChild(inputDiv);

  document.getElementById('submitDays').addEventListener('click', () => {
    const answer = document.getElementById('daysInput').value;
    const startDate = new Date('2020-04-06');
    const today = new Date();
    const diffDays = Math.floor((today - startDate)/(1000*60*60*24));
    if(answer == diffDays){
      alert(`Perfect! 😍 (${diffDays} days)`);
      startFlowerRain();
      setTimeout(()=>{
        showThirdQuestion();
        document.getElementById('secondQuestion').remove();
      },1000);
    } else alert("Close! Try again 💌");
  });
}

// Flower Rain
function startFlowerRain(){
  for(let i=0;i<50;i++){
    const flower=document.createElement('div');
    flower.classList.add('flower');
    flower.style.left=Math.random()*100+'vw';
    flower.style.animationDuration=(3+Math.random()*3)+'s';
    flower.style.fontSize=(20+Math.random()*20)+'px';
    flower.innerText='🌸';
    document.body.appendChild(flower);
    setTimeout(()=>flower.remove(),6000);
  }
}

// Q3 Marriage
let oneYearClickCount = 0;
function showThirdQuestion(){
  question.innerText = "Evlo naal-la Kalyanam pannikanumnu aasa? 💍";
  const container = document.querySelector('.container');
  const div = document.createElement('div');
  div.id = 'thirdQuestion';
  div.classList.add('fade-in');
  div.innerHTML = `
    <button id="oneYearBtn">1 year ❤️</button>
    <button id="twoYearBtn">2 years 💕</button>
    <button id="fiveYearBtn">5 years 💖</button>
  `;
  container.appendChild(div);

  const oneBtn = document.getElementById('oneYearBtn');
  oneBtn.addEventListener('click', () => {
    growButton(oneBtn);
    oneYearClickCount++;
    if(oneYearClickCount >= 3){
      confettiCelebrate('1 year');
      setTimeout(()=>{
        showFourthQuestion();
        document.getElementById('thirdQuestion').remove();
      }, 500);
    }
  });
}

// Q4 Dress
function showFourthQuestion(){
  question.innerText="Namma first time veliya pogum bodhu ena colour dress potrundhom? 💙";
  const container=document.querySelector('.container');
  const div=document.createElement('div');
  div.id='fourthQuestion';
  div.classList.add('fade-in');
  div.innerHTML=`
    <button onclick="checkDressAnswer('red')">Red ❤️</button>
    <button onclick="checkDressAnswer('green')">Green 💚</button>
    <button onclick="checkDressAnswer('blue')">Blue 💙</button>
    <button onclick="checkDressAnswer('yellow')">Yellow 💛</button>
  `;
  container.appendChild(div);
}

function checkDressAnswer(choice){
  if(choice==='blue'){
    alert("Yes! Dress blue ah 😍");
    startFlowerRain();
    setTimeout(()=>{
      showFifthQuestion();
      document.getElementById('fourthQuestion').remove();
    },1000);
  } else alert("Wrong 😏 Try again 💌");
}

// Q5 Surprise
let surpriseClickCount = 0;
function showFifthQuestion() {
  question.innerText = "Unakku oru surprise ready irukku, open panriya? 🎁";
  const container = document.querySelector('.container');
  const div = document.createElement('div');
  div.id = 'fifthQuestion';
  div.classList.add('fade-in');
  div.innerHTML = `
    <button id="surpriseYes">Yes 😍</button>
    <button id="noBtn5">No 😅</button>
  `;
  container.appendChild(div);

  const yes = document.getElementById('surpriseYes');
  yes.addEventListener('click', () => {
    growButton(yes);
    surpriseClickCount++;
    if(surpriseClickCount >= 3) showFinalSurprise();
  });

  // Make 5th No button move
  makeButtonMove("noBtn5");
}

// Confetti
function confettiCelebrate(choice){
  for(let i=0;i<50;i++){
    const conf=document.createElement('div');
    conf.classList.add('confetti');
    conf.style.left=Math.random()*100+'vw';
    conf.style.backgroundColor=getRandomColor();
    conf.style.animationDuration=(2+Math.random()*3)+'s';
    document.body.appendChild(conf);
    setTimeout(()=>conf.remove(),5000);
  }
}
function getRandomColor(){
  const colors=['#FFD700','#FF69B4','#FF4500','#00BFFF','#ADFF2F','#FF1493'];
  return colors[Math.floor(Math.random()*colors.length)];
}

// Final Surprise
function showFinalSurprise(){
  document.getElementById('fifthQuestion').style.display='none';
  question.style.display='none';
  const finalDiv=document.getElementById('finalSurprise');
  finalDiv.style.display='block';

  const slides=document.querySelectorAll('.slide');
  let current=0;
  slides[current].classList.add('active');
  setInterval(()=>{
    slides[current].classList.remove('active');
    current=(current+1)%slides.length;
    slides[current].classList.add('active');
  },3000);

  document.getElementById('loveMusic').play();
  setInterval(startFlowerRain,3000);
}