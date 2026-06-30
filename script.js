// ===============================
// FINAL SCRIPT
// PART 1
// ===============================

const loading = document.getElementById("loading");

const opening = document.getElementById("opening");

const typingPage = document.getElementById("typingPage");

const cakePage = document.getElementById("cakePage");

const giftPage = document.getElementById("giftPage");

const photoPage = document.getElementById("photoPage");

const endingPage = document.getElementById("endingPage");

const startBtn = document.getElementById("startBtn");

const giftBtn = document.getElementById("giftBtn");

const openGift = document.getElementById("openGift");

const restartBtn = document.getElementById("restartBtn");

const music = document.getElementById("music");

const typingText = document.getElementById("typingText");

const progressBar = document.getElementById("progressBar");


// ===============================
// LOADING
// ===============================

window.addEventListener("load",()=>{

    setTimeout(()=>{

        loading.style.display="none";

    },2500);

});


// ===============================
// TYPING TEXT
// ===============================

const message = `

Hi Zahra 👋

Selamat ulang tahun yaa 

Semoga semua doa baik
menghampirimu. 

`;

let index = 0;


// ===============================
// START BUTTON
// ===============================

startBtn.onclick = ()=>{

    opening.classList.add("hide");

    typingPage.classList.remove("hide");

    music.play();

    typingEffect();

    progressAnimation();

};


// ===============================
// TYPEWRITER
// ===============================

function typingEffect(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typingEffect,45);

    }

}


// ===============================
// PROGRESS BAR
// ===============================

let width = 0;

function progressAnimation(){

    const timer = setInterval(()=>{

        width++;

        progressBar.style.width = width + "%";

        if(width>=100){

            clearInterval(timer);

            setTimeout(()=>{

                typingPage.classList.add("hide");

                cakePage.classList.remove("hide");

            },1000);

        }

    },70);

}


// ===============================
// TAB TITLE
// ===============================

const titles=[

"🎂 Happy Birthday",

" Zahra",

"🌸 Best Wishes",

"🎉 Happy Birthday Zahra"

];

let t=0;

setInterval(()=>{

document.title=titles[t];

t++;

if(t>=titles.length){

t=0;

}

},2000);

// ===============================
// FINAL SCRIPT
// PART 2
// Cake → Gift → Photo
// ===============================

// Tombol Open Gift di halaman Cake
giftBtn.addEventListener("click", () => {

    // Sembunyikan halaman cake
    cakePage.classList.add("hide");

    // Tampilkan halaman gift
    giftPage.classList.remove("hide");

});

// ====================================
// Animasi membuka hadiah
// ====================================

openGift.addEventListener("click", () => {

    const giftBox = document.querySelector(".giftBox");

    if(giftBox){
        giftBox.style.animation = "none";
        giftBox.style.transform = "scale(1.2)";
    }

    if(typeof confetti === "function"){
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.6 }
        });
    }

    setTimeout(() => {

        giftPage.style.display = "none";
        photoPage.style.display = "flex";

    }, 1500);

});

// ====================================
// Efek glow pada foto
// ====================================

const photoFrame = document.querySelector(".photoFrame");

setInterval(() => {

    if(photoFrame){

        photoFrame.style.boxShadow =
        "0 0 60px rgba(255,255,255,.9), 0 20px 45px rgba(0,0,0,.35)";

        setTimeout(() => {

            photoFrame.style.boxShadow =
            "0 20px 45px rgba(0,0,0,.35)";

        },800);

    }

},1800);

// ====================================
// Floating Hearts
// ====================================

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.bottom = "-40px";

    heart.style.fontSize = (20 + Math.random()*20) + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "999";

    heart.style.transition = "6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform =
        `translateY(-120vh) rotate(${Math.random()*720}deg)`;

        heart.style.opacity = "0";

    },100);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,800);

// ====================================
// Floating Sparkles
// ====================================

function createSparkle(){

    const s = document.createElement("div");

    s.innerHTML = "✨";

    s.style.position="fixed";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    s.style.pointerEvents="none";

    s.style.fontSize="18px";

    s.style.opacity=".8";

    s.style.transition="2s";

    document.body.appendChild(s);

    setTimeout(()=>{

        s.style.opacity="0";

        s.style.transform="scale(2)";

    },50);

    setTimeout(()=>{

        s.remove();

    },2000);

}

setInterval(createSparkle,600);

// ====================================
// Auto pindah ke Ending
// ====================================

setTimeout(() => {

    if(!photoPage.classList.contains("hide")){

        photoPage.classList.add("hide");

        endingPage.classList.remove("hide");

        endingPage.classList.add("fadeIn");

        setTimeout(()=>{

typingEnding();

},600);

        confetti({

            particleCount:300,

            spread:180,

            origin:{y:.7}

        });

    }

},35000);

// ===============================
// FINAL SCRIPT
// PART 3
// Photo -> Ending -> Restart
// ===============================

// ===============================
// Firework Effect
// ===============================

function firework(){

    confetti({

        particleCount:120,

        spread:100,

        origin:{
            x:Math.random(),
            y:Math.random()*0.6
        }

    });

}

setInterval(()=>{

    if(!photoPage.classList.contains("hide")){

        firework();

    }

},1800);

// ===============================
// Cursor Hearts
// ===============================

document.addEventListener("mousemove",(e)=>{

    const heart=document.createElement("div");

    heart.innerHTML="💖";

    heart.style.position="fixed";

    heart.style.left=e.clientX+"px";

    heart.style.top=e.clientY+"px";

    heart.style.pointerEvents="none";

    heart.style.fontSize="16px";

    heart.style.transition="1s linear";

    heart.style.zIndex="9999";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.opacity="0";

        heart.style.transform="translateY(-30px) scale(1.8)";

    },20);

    setTimeout(()=>{

        heart.remove();

    },1000);

});

// ===============================
// Auto Ending
// ===============================

setTimeout(()=>{

    if(!photoPage.classList.contains("hide")){

        photoPage.classList.add("hide");

        endingPage.classList.remove("hide");

        endingPage.classList.add("fadeIn");

        confetti({

            particleCount:250,

            spread:180,

            origin:{y:.7}

        });

    }

},25000);

// ===============================
// Restart
// ===============================

restartBtn.onclick=()=>{

    location.reload();

};

// ===============================
// Easter Egg
// Klik kue 5x
// ===============================

let tap=0;

const cake=document.querySelector(".cake");

if(cake){

cake.addEventListener("click",()=>{

tap++;

if(tap==5){

confetti({

particleCount:500,

spread:360,

origin:{y:.6}

});

alert("🎉 Happy Birthday Zahra ");

tap=0;

}

});

}

// ===============================
// Made With Love
// ===============================

const made=document.createElement("div");

made.className="made";

made.innerHTML="Made with  by Venno";

document.body.appendChild(made);

// ===============================
// Audio Fade In
// ===============================

music.volume=0;

let volume=0;

const fade=setInterval(()=>{

volume+=0.05;

music.volume=volume;

if(volume>=1){

clearInterval(fade);

}

},250);

// ===============================
// ENDING MESSAGE
// ===============================

const endingText = `

Semoga di usia yang baru ini,

semua doa baikmu
dikabulkan satu per satu.

Semoga setiap langkahmu
dipenuhi kebahagiaan.

Semoga semua impianmu
perlahan menjadi kenyataan.

Selalu diberikan kesehatan

Tetap jadi Zahra
yang selalu baik sama siapapun😜.

Never stop being
the amazing person you are.

✨✨✨

Once Again...

🎂 Happy Birthday 🎂

With,

— Venno

`;

const endingMessage =
document.getElementById("endingMessage");

let endingIndex=0;

function typingEnding(){

    if(endingIndex<endingText.length){

        endingMessage.innerHTML +=
        endingText.charAt(endingIndex);

        endingIndex++;

        setTimeout(typingEnding,35);

    }

}