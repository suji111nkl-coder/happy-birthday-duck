// ======================================
// MATRIX RAIN + LOADING
// ======================================

const matrix = document.getElementById("matrix");
const ctx = matrix.getContext("2d");

const loading = document.getElementById("loading");
const terminal = document.getElementById("terminal");
const birthday = document.getElementById("birthday");
const secret = document.getElementById("secret");

const bar = document.getElementById("bar");
const percent = document.getElementById("percent");

const terminalText = document.getElementById("terminalText");

const secretBtn = document.getElementById("secretBtn");

const bgm = document.getElementById("bgm");
const beep = document.getElementById("beep");

// ======================
// MATRIX
// ======================

matrix.width = window.innerWidth;
matrix.height = window.innerHeight;

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*";

const chars = letters.split("");

const fontSize = 16;

const columns = Math.floor(matrix.width / fontSize);

const drops = [];

for(let i=0;i<columns;i++){

    drops[i]=1;

}

function drawMatrix(){

    ctx.fillStyle="rgba(2,6,23,0.08)";
    ctx.fillRect(0,0,matrix.width,matrix.height);

    ctx.fillStyle="#00e5ff";
    ctx.font=fontSize+"px monospace";

    for(let i=0;i<drops.length;i++){

        const txt=chars[
            Math.floor(Math.random()*chars.length)
        ];

        ctx.fillText(
            txt,
            i*fontSize,
            drops[i]*fontSize
        );

        if(
            drops[i]*fontSize>matrix.height &&
            Math.random()>0.975
        ){

            drops[i]=0;

        }

        drops[i]++;

    }

}

setInterval(drawMatrix,35);

// ======================
// LOADING BAR
// ======================

let value=0;

const load=setInterval(()=>{

    value++;

    bar.style.width=value+"%";

    percent.innerHTML=
    "Initializing "+value+"%";

    if(value>=100){

        clearInterval(load);

        setTimeout(startTerminal,800);

    }

},45);

// ======================================
// TERMINAL
// ======================================

const lines = [

"> Connecting to NASA Satellite...",
"> Connection Established ✔",

"",
"> Bypassing Firewall...",
"> Firewall Breached ✔",

"",
"> Accessing Secure Database...",
"> Downloading User Information...",

"",
"> TARGET FOUND ✔",

"",
"> Name : Duck ehh 🐣🦆",
"> Status : World's Best Friend 💙",

"",
"> Reading Memories...",
"> ███████████████████ 100%",

"",
"> Reading Photos...",
"> Reading Chats...",
"> Friendship Level : ∞",

"",
"> WARNING ⚠",

"",
"> YOUR DEVICE HAS BEEN HACKED.",

"",
">",

"> 😂😂 JUST KIDDING 😂😂",

"",
"> Preparing Birthday Surprise...",

"",
"> Loading Happiness...",

"",
"> SUCCESS ✔"

];

let lineIndex = 0;

function startTerminal(){

    loading.classList.add("hidden");

    terminal.classList.remove("hidden");

    typeLine();

}

function typeLine(){

    if(lineIndex >= lines.length){

        setTimeout(showBirthday,2000);

        return;

    }

    let text = lines[lineIndex];

    let charIndex = 0;

    function typing(){

        if(charIndex < text.length){

            terminalText.innerHTML += text.charAt(charIndex);

            if(beep){

                beep.currentTime = 0;

                beep.play().catch(()=>{});

            }

            charIndex++;

            terminal.scrollTop = terminal.scrollHeight;

            setTimeout(typing,25);

        }

        else{

            terminalText.innerHTML += "\n";

            lineIndex++;

            setTimeout(typeLine,220);

        }

    }

    typing();

}

// ======================================
// BIRTHDAY REVEAL
// ======================================

function showBirthday(){

    terminal.classList.add("hidden");

    birthday.classList.remove("hidden");

    document.getElementById("hearts").style.display="block";

    document.getElementById("balloons").style.display="block";

    startConfetti();

    startFireworks();

    if(bgm){

        bgm.volume=0.6;

        bgm.play().catch(()=>{});

    }

}

// ======================================
// SECRET BUTTON
// ======================================

secretBtn.onclick=function(){

    birthday.classList.add("hidden");

    secret.classList.remove("hidden");

}

// ======================================
// HEARTS
// ======================================

const hearts=document.getElementById("hearts");

hearts.style.display="none";

// ======================================
// BALLOONS
// ======================================

const balloons=document.getElementById("balloons");

balloons.style.display="none";

// ======================================
// CONFETTI
// ======================================

const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

const confetti = [];

for(let i=0;i<180;i++){

    confetti.push({

        x:Math.random()*confettiCanvas.width,
        y:Math.random()*confettiCanvas.height,

        r:Math.random()*6+2,

        dx:(Math.random()-0.5)*2,

        dy:Math.random()*3+2

    });

}

function startConfetti(){

    animateConfetti();

}

function animateConfetti(){

    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confetti.forEach(c=>{

        confettiCtx.beginPath();

        confettiCtx.fillStyle="#00e5ff";

        confettiCtx.arc(
            c.x,
            c.y,
            c.r,
            0,
            Math.PI*2
        );

        confettiCtx.fill();

        c.x+=c.dx;
        c.y+=c.dy;

        if(c.y>confettiCanvas.height){

            c.y=-10;

            c.x=Math.random()*confettiCanvas.width;

        }

    });

    requestAnimationFrame(
        animateConfetti
    );

}

// ======================================
// FIREWORKS
// ======================================

const fireCanvas=document.getElementById("fireworks");
const fireCtx=fireCanvas.getContext("2d");

fireCanvas.width=window.innerWidth;
fireCanvas.height=window.innerHeight;

const sparks=[];

for(let i=0;i<100;i++){

    sparks.push({

        x:Math.random()*fireCanvas.width,

        y:Math.random()*fireCanvas.height,

        dx:(Math.random()-0.5)*8,

        dy:(Math.random()-0.5)*8,

        life:100

    });

}

function startFireworks(){

    animateFire();

}

function animateFire(){

    fireCtx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    sparks.forEach(s=>{

        fireCtx.beginPath();

        fireCtx.fillStyle="#00e5ff";

        fireCtx.arc(
            s.x,
            s.y,
            3,
            0,
            Math.PI*2
        );

        fireCtx.fill();

        s.x+=s.dx;

        s.y+=s.dy;

        s.life--;

        if(s.life<=0){

            s.x=Math.random()*fireCanvas.width;

            s.y=Math.random()*fireCanvas.height;

            s.life=100;

        }

    });

    requestAnimationFrame(
        animateFire
    );

}

// ======================================
// RESIZE
// ======================================

window.onresize=function(){

    matrix.width=window.innerWidth;
    matrix.height=window.innerHeight;

    confettiCanvas.width=window.innerWidth;
    confettiCanvas.height=window.innerHeight;

    fireCanvas.width=window.innerWidth;
    fireCanvas.height=window.innerHeight;

}
