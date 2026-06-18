// 1. FLOATING HEARTS GENERATOR (Background Animation)
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    if (!container) return;
    const heartsSymbols = ['❤️', '💖', '🌸', '✨'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerText = heartsSymbols[Math.floor(Math.random() * heartsSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
        
        setTimeout(() => { heart.remove(); }, 6000);
    }, 400);
}
createFloatingHearts();

// 2. OPEN THE MEMORY BOOK & BURST CONFETTI
let slideIndex = 1; // Global Slider Index

function openBox() {
    document.getElementById('memory-box').classList.add('hidden');
    document.getElementById('content-container').classList.remove('hidden');
    
    // Premium Celebration Confetti 🎉
    if (typeof confetti === 'function') {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    }
    
    // Initialize Slideshow when book opens
    showSlides(slideIndex);
    
    // Auto-play music attempt
    toggleMusic();
}

// 3. BACKGROUND TRACK MUSIC PLAYER
let isMusicPlaying = false;
const bgMusic = document.getElementById('bg-music');
const vinylDisk = document.getElementById('vinyl');

function toggleMusic() {
    if (!bgMusic || !vinylDisk) return;
    if (!isMusicPlaying) {
        bgMusic.play().then(() => {
            vinylDisk.classList.add('spinning');
            isMusicPlaying = true;
        }).catch(() => console.log("Sound activate karne ke liye direct vinyl disk pe click karo!"));
    } else {
        bgMusic.pause();
        vinylDisk.classList.remove('spinning');
        isMusicPlaying = false;
    }
}

// 4. DYNAMIC FRIENDSHIP DAY COUNTER
// Yahan wo date dalo jab tum mile the (Format: YYYY-MM-DD)
const startRelationDate = new Date("2023-05-20T00:00:00"); 

function runCounter() {
    const counterElement = document.getElementById("friendship-counter");
    if (!counterElement) return;
    
    const now = new Date();
    const diff = now - startRelationDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    
    counterElement.innerText = `${days}d : ${hours}h : ${mins}m : ${secs}s`;
}
setInterval(runCounter, 1000);

// 5. VOICE NOTE MECHANISM
let isVoicePlaying = false;
const voiceAudio = document.getElementById('voice-msg');

function playVoiceNote() {
    const micBtn = document.querySelector('.mic-btn');
    if (!voiceAudio || !micBtn) return;

    if (!isVoicePlaying) {
        if (isMusicPlaying && bgMusic) bgMusic.volume = 0.15; // Music volume slow ho jayega
        voiceAudio.play();
        micBtn.innerText = "⏸️ Pause Voice Note";
        isVoicePlaying = true;
    } else {
        voiceAudio.pause();
        if (isMusicPlaying && bgMusic) bgMusic.volume = 1.0; // Music volume normal
        micBtn.innerText = "▶️ Play My Voice Note";
        isVoicePlaying = false;
    }
}

if (voiceAudio) {
    voiceAudio.onended = () => {
        if (isMusicPlaying && bgMusic) bgMusic.volume = 1.0;
        const micBtn = document.querySelector('.mic-btn');
        if (micBtn) micBtn.innerText = "▶️ Play My Voice Note";
        isVoicePlaying = false;
    };
}

// 6. MEMORY WALL IMAGE SLIDER LOGIC
function plusSlides(n) { 
    showSlides(slideIndex += n); 
}

function showSlides(n) {
    let slides = document.getElementsByClassName("mySlides");
    if (slides.length === 0) return;
    
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex-1].style.display = "block";
}

// 7. FRIENDSHIP JAR LOGIC (FIXED)
const jarReasons = [
    "✨ Kyunki tum bina kuch bole hi samajh jaate ho ki main kab fake smile kar raha hu.",
    "✨ Tum mere sabse bekar aur bachkani decisions pe bhi mujhe kabhi judge nahi karte.",
    "✨ Hum dono ki pagal panti ka level ek dum perfect match hota hai!",
    "✨ Tum mere lambe aur boring voice notes ko bhi 2x speed pe bina complain kiye sun lete ho.",
    "✨ Sach bolu toh, agar tum na hote toh life 100x zyada boring hoti."
];

function pullFromJar() {
    const textBox = document.getElementById('jar-message');
    if (!textBox) return;
    
    const randomIdx = Math.floor(Math.random() * jarReasons.length);
    textBox.innerText = jarReasons[randomIdx];
    
    // Effect when clicked 🎉
    if (typeof confetti === 'function') {
        confetti({ particleCount: 30, angle: 90, spread: 45, origin: { y: 0.7 } });
    }
}

// 8. OPEN WHEN LETTERS DIALOGUE (FIXED)
const letterTexts = {
    sad: "🌻 Hey, agar tum thoda low feel kar rahe ho toh yaad rakho: tum bohot strong ho. Mujhe abhi call karo ya phir humare un gande aur funny screenshots wale folder ko dekh kar thoda has lo!",
    bored: "🥱 Bored ho rahe ho? Chalo humari purani chat history padhte hain ya koi game khelte hain. Mujhe jaldi se ek hi-fi text bhejo abhi ke abhi!",
    mad: "😤 Agar mujhse gussa ho, toh main pehle se hi sorry maang leta hu! Chalo momos ya burger khane chalte hain aur gussa khatam karte hain. Gusse me tum bilkul acche nahi lagte wese. 😉"
};

function openLetter(mood) {
    const display = document.getElementById('letter-display');
    if (!display) return;
    
    display.innerText = letterTexts[mood];
    display.classList.remove('hidden');
}

// 9. MINI QUIZ & CERTIFICATE UNLOCKER
function answerQuiz(isTrueOption) {
    const feedback = document.getElementById('quiz-res');
    const certLock = document.getElementById('cert-lock');
    if (!feedback) return;

    if (isTrueOption) {
        feedback.style.color = "#28a745";
        feedback.innerText = "Ek dum sahi choice! 🏆 Niche dekho award unlock ho gaya hai.";
        if (certLock) certLock.style.display = "none";
        if (typeof confetti === 'function') {
            confetti({ particleCount: 80, spread: 60 });
        }
    } else {
        feedback.style.color = "#dc3545";
        feedback.innerText = "Wrong answer! Main toh shareef hu, tum hi dramatic ho, phir se try karo! 😉";
    }
}

// 10. FINAL SURPRISE UNFOLD ANIMATION
function unfoldLetterAnimation(envelopeElement) {
    if (!envelopeElement) return;
    envelopeElement.style.display = "none";
    
    const actualLetter = document.getElementById('actual-letter');
    if (actualLetter) {
        actualLetter.classList.remove('hidden');
    }
    
    if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 100, origin: { y: 0.8 } });
    }
}