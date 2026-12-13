// Reasons I adore you 💙  (edit the text / emoji / gif here)
const reasons = [
    {
        text: "You weird me in with your silly selfies, your love of dork dancing, your laugh and so much more.",
        emoji: "🤪",
        gif: "jaime-selfie.jpg",
        photo: true
    },
    {
        text: "We have so much fun together, it's actually crazy amazing. I get just a lil bit happy on the days I know I'm seeing you x",
        emoji: "☀️",
        gif: "sunrise.gif"
    },
    {
        text: "We share so much in common: sport, food (so much food) and music compatibility. We're going to have such adventures together!",
        emoji: "🌊",
        gif: "jaime-beach-glow.jpg",
        photo: true
    }
];

let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const img = document.createElement('img');
    img.className = reason.photo ? 'reason-gif reason-photo' : 'reason-gif';
    img.src = reason.gif;
    img.alt = '';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = `${reason.emoji} ${reason.text}`;

    card.append(img, text);
    gsap.from(card, { opacity: 0, y: 50, duration: 0.6, ease: "back.out" });
    return card;
}

function goToMemories() {
    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => { window.location.href = 'last.html'; }
    });
}

function displayNewReason() {
    if (isTransitioning) return;
    if (currentReasonIndex >= reasons.length) { goToMemories(); return; }
    isTransitioning = true;

    const card = createReasonCard(reasons[currentReasonIndex]);
    reasonsContainer.appendChild(card);
    reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
    currentReasonIndex++;

    // keep the newest card in view on phones
    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);

    if (currentReasonIndex === reasons.length) {
        shuffleButton.textContent = "Surf to Our Memories 🏄‍♀️";
        shuffleButton.classList.add('story-mode');
        gsap.fromTo(shuffleButton, { scale: 0.85 }, { scale: 1, duration: 0.8, ease: "elastic.out" });
    } else {
        shuffleButton.textContent = "Another reason... 🌊";
    }

    for (let i = 0; i < 3; i++) createFloatingElement();
    setTimeout(() => { isTransitioning = false; }, 500);
}

shuffleButton.addEventListener('click', displayNewReason);

// Floating beach bits
function createFloatingElement() {
    const elements = ['🐚', '🌊', '☀️', '🐠', '🐬', '💙', '🌴', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 18 + 16) + 'px';
    document.body.appendChild(element);

    gsap.fromTo(element, { opacity: 0.9 }, {
        y: -300,
        x: Math.random() * 60 - 30,
        opacity: 0,
        duration: Math.random() * 4 + 6,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Custom cursor (desktop only)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.2 });
});

setInterval(createFloatingElement, 2000);
