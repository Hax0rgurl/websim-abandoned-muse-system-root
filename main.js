// Sound Management
const sounds = {
    click: new Audio('typing_sfx.mp3'),
    glitch: new Audio('glitch_sfx.mp3'),
    drone: new Audio('drone_ambient.mp3')
};

sounds.drone.loop = true;
sounds.drone.volume = 0.3;

let isMuted = true;
const muteBtn = document.getElementById('mute-btn');

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? "[UNMUTE AUDIO]" : "[MUTE AUDIO]";
    
    if (!isMuted) {
        // User interaction required to start audio context
        sounds.drone.play().catch(e => console.log("Audio play blocked", e));
        sounds.glitch.play().catch(e => {});
        muteBtn.style.color = "var(--accent-red)";
        muteBtn.style.borderColor = "var(--accent-red)";
    } else {
        sounds.drone.pause();
        muteBtn.style.color = "#666";
        muteBtn.style.borderColor = "#333";
    }
});

// Navigation Logic
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');

function switchSection(targetId) {
    // Play sound
    if (!isMuted) {
        sounds.click.currentTime = 0;
        sounds.click.play();
    }

    // Update Nav UI
    navItems.forEach(item => {
        if (item.dataset.target === targetId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update Content UI
    sections.forEach(sec => {
        sec.classList.remove('active');
        if (sec.id === targetId) {
            // Slight delay for "loading" feel
            setTimeout(() => {
                sec.classList.add('active');
            }, 100);
        }
    });

    // Random Glitch Effect
    triggerGlitch();
}

navItems.forEach(item => {
    item.addEventListener('click', () => {
        const target = item.dataset.target;
        switchSection(target);
    });
});

// Clock
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour12: false });
    document.getElementById('clock').textContent = timeString;
}
setInterval(updateClock, 1000);
updateClock();

// Glitch Effect Simulator
function triggerGlitch() {
    const body = document.body;
    body.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
    
    setTimeout(() => {
        body.style.transform = 'translate(0,0)';
    }, 50);

    if (!isMuted && Math.random() > 0.7) {
        sounds.glitch.volume = 0.2;
        sounds.glitch.currentTime = 0;
        sounds.glitch.play();
    }
}

// Random aesthetic events
setInterval(() => {
    if (Math.random() > 0.95) {
        triggerGlitch();
    }
}, 2000);

// Gallery Modal Logic
const modal = document.getElementById('gallery-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modal-close');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const title = item.dataset.title;
        const desc = item.dataset.desc;

        modalImg.src = imgSrc;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        
        modal.style.display = 'flex';
        
        // Play click sound
        if (!isMuted) {
            sounds.click.currentTime = 0;
            sounds.click.play();
        }
    });
});

modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Initialize
console.log("%c ABANDONED MUSE // SYSTEM READY", "color: #ff003c; font-size: 20px; font-weight: bold; background: #000; padding: 10px;");