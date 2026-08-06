document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Loading Screen ---
    const loadingScreen = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000); // Tampil minimal 1 detik
    });

    // --- 2. Music Player ---
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
        } else {
            bgMusic.play();
            musicBtn.classList.add('playing');
            document.getElementById('music-notification').classList.add('hidden');
        }
        isPlaying = !isPlaying;
    });

    // --- 3. Open Button Logic ---
    const openBtn = document.getElementById('open-btn');
    const mainContent = document.getElementById('main-content');
    const musicNotification = document.getElementById('music-notification');

    openBtn.addEventListener('click', () => {
        // Hide Section 1 smoothly
        document.getElementById('section-1').style.display = 'none';
        
        // Show rest of the page
        mainContent.classList.remove('hidden');
        
        // Show Music Notification
        musicNotification.classList.remove('hidden');
        setTimeout(() => {
            musicNotification.classList.add('hidden');
        }, 5000); // Hilang setelah 5 detik

        // Scroll to Section 2
        window.scrollTo({
            top: document.getElementById('section-2').offsetTop,
            behavior: 'smooth'
        });
    });

    // --- 4. Scroll Progress & Fade-up Animation ---
    const progressBar = document.getElementById('progress-bar');
    const fadeUpElements = document.querySelectorAll('.fade-up');

    window.addEventListener('scroll', () => {
        // Progress bar
        let scrollTop = window.scrollY;
        let docHeight = document.body.offsetHeight - window.innerHeight;
        let scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + "%";

        // Fade up observer manual
        fadeUpElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight - 100) {
                el.classList.add('visible');
                
                // Trigger typing if section 2 is visible
                if(el.querySelector('#typing-text') && !el.classList.contains('typed')) {
                    el.classList.add('typed');
                    typeMessage();
                }
            }
        });
    });

    // --- 5. Typing Animation (Section 2) ---
    const message = `I don't know exactly when everything started...

But somehow...

You became the person I always look forward to talking with.

Every conversation,
every laugh,
every little moment with you
has quietly become one of my favorite parts of the day.`;
    
    const typingTextEl = document.getElementById('typing-text');
    let charIndex = 0;

    function typeMessage() {
        if (charIndex < message.length) {
            let char = message.charAt(charIndex);
            if (char === '\n') {
                typingTextEl.innerHTML += '<br>';
            } else {
                typingTextEl.innerHTML += char;
            }
            charIndex++;
            setTimeout(typeMessage, 60); // Kecepatan mengetik
        }
    }

    // --- 6. Envelope Logic ---
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    envelopeWrapper.addEventListener('click', () => {
        envelopeWrapper.classList.toggle('open');
    });

    // --- 7. The Question Logic (Yes/No Buttons) ---
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const noTexts = [
        "Really?", 
        "Think Again 🥺", 
        "Please?", 
        "One More Chance?", 
        "Don't Break My Heart 💔",
        "Are you sure?",
        "Click YES instead! 😭"
    ];
    let noClickCount = 0;

    function evadeCursor() {
        // Change text
        noBtn.innerText = noTexts[noClickCount % noTexts.length];
        noClickCount++;

        // Shrink button slightly
        let currentScale = 1 - (noClickCount * 0.05);
        if (currentScale < 0.5) currentScale = 0.5;

        // Move randomly within the section
        const section5 = document.getElementById('section-5');
        const secRect = section5.getBoundingClientRect();
        
        const maxX = secRect.width - noBtn.offsetWidth - 40;
        const maxY = secRect.height - noBtn.offsetHeight - 40;

        const randomX = Math.floor(Math.random() * maxX) - (maxX / 2);
        const randomY = Math.floor(Math.random() * maxY) - (maxY / 2);

        noBtn.style.position = 'absolute';
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px) scale(${currentScale})`;
    }

    // Evade on hover (Desktop) and click (Mobile)
    noBtn.addEventListener('mouseover', evadeCursor);
    noBtn.addEventListener('click', evadeCursor);

    // YES Button Click
    yesBtn.addEventListener('click', () => {
        createConfetti();
        document.getElementById('yes-popup').classList.remove('hidden');
    });

    // Begin Story Button (Move to Ending)
    document.getElementById('begin-story-btn').addEventListener('click', () => {
        document.getElementById('yes-popup').classList.add('hidden');
        document.getElementById('section-5').style.display = 'none';
        document.getElementById('section-6').classList.remove('hidden');
        
        setTimeout(() => {
            document.querySelector('#section-6 .ending-content').classList.add('visible');
        }, 500);
    });

    // --- 8. Floating Background Hearts ---
    const heartsBgContainer = document.getElementById('floating-hearts-bg');
    function createBgHeart() {
        const heart = document.createElement('div');
        heart.classList.add('bg-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        heartsBgContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 10000);
    }
    setInterval(createBgHeart, 600);

    // --- 9. Confetti Effect (When YES is clicked) ---
    function createConfetti() {
        const colors = ['#F8BBD0', '#F48FB1', '#ff0000', '#ffffff'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Random shape (some circles, some squares)
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            }
            
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confetti.style.animationDelay = (Math.random() * 2) + 's';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    // --- 10. Cursor Sparkle Effect ---
    let lastSparkle = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkle > 50) { // Limit sparkle creation rate
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            document.body.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 1000);
            lastSparkle = now;
        }
    });
});