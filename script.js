// Audio Context untuk musik ulang tahun
let audioContext;
let isPlaying = false;

// Fungsi untuk membuat konfeti
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const colors = ['#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#ffd89b', '#19547b'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            confettiContainer.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 30);
    }
}

// Fungsi untuk memutar melodi "Happy Birthday"
function playHappyBirthdaySong() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    // Nada untuk lagu "Happy Birthday" (dalam Hz)
    const notes = {
        'C4': 261.63,
        'D4': 293.66,
        'E4': 329.63,
        'F4': 349.23,
        'G4': 392.00,
        'A4': 440.00,
        'B4': 493.88,
        'C5': 523.25
    };
    
    // Melodi "Happy Birthday"
    const melody = [
        { note: 'G4', duration: 0.4 },
        { note: 'G4', duration: 0.2 },
        { note: 'A4', duration: 0.6 },
        { note: 'G4', duration: 0.6 },
        { note: 'C5', duration: 0.6 },
        { note: 'B4', duration: 1.2 },
        
        { note: 'G4', duration: 0.4 },
        { note: 'G4', duration: 0.2 },
        { note: 'A4', duration: 0.6 },
        { note: 'G4', duration: 0.6 },
        { note: 'D4', duration: 0.6 },
        { note: 'C5', duration: 1.2 },
        
        { note: 'G4', duration: 0.4 },
        { note: 'G4', duration: 0.2 },
        { note: 'G4', duration: 0.6 },
        { note: 'E4', duration: 0.6 },
        { note: 'C5', duration: 0.6 },
        { note: 'B4', duration: 0.6 },
        { note: 'A4', duration: 1.2 },
        
        { note: 'F4', duration: 0.4 },
        { note: 'F4', duration: 0.2 },
        { note: 'E4', duration: 0.6 },
        { note: 'C5', duration: 0.6 },
        { note: 'D4', duration: 0.6 },
        { note: 'C5', duration: 1.2 }
    ];
    
    let currentTime = audioContext.currentTime;
    
    melody.forEach(({ note, duration }) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = notes[note];
        oscillator.type = 'sine';
        
        // Envelope untuk suara yang lebih halus
        gainNode.gain.setValueAtTime(0, currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, currentTime + duration);
        
        oscillator.start(currentTime);
        oscillator.stop(currentTime + duration);
        
        currentTime += duration;
    });
    
    return currentTime - audioContext.currentTime;
}

// Fungsi untuk toggle musik
function toggleMusic() {
    const musicBtn = document.getElementById('musicBtn');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    
    if (!isPlaying) {
        const duration = playHappyBirthdaySong();
        isPlaying = true;
        musicIcon.textContent = '🎶';
        musicText.textContent = 'Musik Dimainkan...';
        musicBtn.style.animation = 'pulse 0.5s infinite';
        
        // Reset setelah lagu selesai
        setTimeout(() => {
            isPlaying = false;
            musicIcon.textContent = '🎵';
            musicText.textContent = 'Putar Musik';
            musicBtn.style.animation = '';
        }, duration * 1000);
    }
}

// Fungsi untuk animasi saat tombol "Rayakan Sekarang" diklik
function celebrate() {
    createConfetti();
    playHappyBirthdaySong();
    
    // Animasi tambahan pada tombol
    const btn = document.getElementById('celebrateBtn');
    btn.textContent = '🎊 Selamat Bersenang-senang! 🎊';
    
    setTimeout(() => {
        btn.textContent = '🎉 Rayakan Lagi!';
    }, 3000);
}

// Animasi hover pada gallery items
function addGalleryAnimation() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(1.1) rotate(0deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    const celebrateBtn = document.getElementById('celebrateBtn');
    const musicBtn = document.getElementById('musicBtn');
    
    celebrateBtn.addEventListener('click', celebrate);
    musicBtn.addEventListener('click', toggleMusic);
    
    addGalleryAnimation();
    
    // Animasi awal saat halaman dimuat
    setTimeout(() => {
        createConfetti();
    }, 500);
});

// Easter egg: klik pada kue untuk konfeti tambahan
document.addEventListener('DOMContentLoaded', function() {
    const cake = document.querySelector('.cake');
    if (cake) {
        cake.addEventListener('click', function() {
            createConfetti();
            this.style.transform = 'scale(1.2) rotate(360deg)';
            setTimeout(() => {
                this.style.transform = '';
            }, 500);
        });
        
        // Tambahkan cursor pointer
        cake.style.cursor = 'pointer';
    }
});