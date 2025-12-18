// ===== CONFIGURATION INITIALE =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialisation
    initQuiz();
    initMusicPlayer();
    initGallery();
    initSurpriseButtons();
    initModal();
    
    // Démarrer avec quelques cœurs flottants
    createFloatingHearts(5);
    
    // Message de bienvenue
    setTimeout(() => {
        showNotification("Bienvenue sur ton site d'anniversaire, Murielle ! ❤️");
    }, 1000);
});

// ===== QUIZ D'AMOUR =====
let currentQuestion = 1;
let totalQuestions = 5;
let score = 0;
let userAnswers = {};

function initQuiz() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    const options = document.querySelectorAll('.option');
    const progressBar = document.getElementById('progressBar');
    
    // Afficher la première question
    showQuestion(currentQuestion);
    updateProgressBar();
    
    // Gestionnaire pour les options
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Retirer la sélection précédente pour cette question
            const currentOptions = this.parentElement.querySelectorAll('.option');
            currentOptions.forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Sélectionner cette option
            this.classList.add('selected');
            
            // Enregistrer la réponse
            userAnswers[currentQuestion] = this.textContent;
            
            // Vérifier si c'est la bonne réponse
            if (this.dataset.correct === "true") {
                this.classList.add('correct');
                if (!userAnswers[`q${currentQuestion}_correct`]) {
                    score++;
                    userAnswers[`q${currentQuestion}_correct`] = true;
                    updateScore();
                }
            } else {
                this.classList.add('incorrect');
                // Montrer la bonne réponse
                const correctOption = this.parentElement.querySelector('[data-correct="true"]');
                if (correctOption) {
                    correctOption.classList.add('correct');
                }
            }
            
            // Désactiver toutes les options après sélection
            currentOptions.forEach(opt => {
                opt.style.pointerEvents = 'none';
            });
        });
    });
    
    // Bouton Suivant
    nextBtn.addEventListener('click', function() {
        if (currentQuestion < totalQuestions) {
            currentQuestion++;
            showQuestion(currentQuestion);
            updateProgressBar();
            updateButtons();
            createFloatingHearts(2);
        }
    });
    
    // Bouton Précédent
    prevBtn.addEventListener('click', function() {
        if (currentQuestion > 1) {
            currentQuestion--;
            showQuestion(currentQuestion);
            updateProgressBar();
            updateButtons();
        }
    });
    
    // Bouton Soumettre
    submitBtn.addEventListener('click', showQuizResult);
}

function showQuestion(questionNum) {
    // Cacher toutes les questions
    document.querySelectorAll('.question-container').forEach(q => {
        q.classList.remove('active');
    });
    
    // Afficher la question actuelle
    const currentQ = document.getElementById(`question${questionNum}`);
    if (currentQ) {
        currentQ.classList.add('active');
    }
}

function updateProgressBar() {
    const progress = (currentQuestion / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.disabled = currentQuestion === 1;
    
    if (currentQuestion === totalQuestions) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'flex';
    } else {
        nextBtn.style.display = 'flex';
        submitBtn.style.display = 'none';
    }
}

function showQuizResult() {
    const resultContainer = document.getElementById('quizResult');
    let message = '';
    let emoji = '';
    
    if (score === 5) {
        message = "🌟 PARFAIT ! Tu connais tout de nos moments ! Tu es vraiment l'amour de ma vie. Je suis si heureux que tu te souviennes de chaque détail. Je t'aime plus que tout !";
        emoji = "💖💖💖";
        launchConfetti();
    } else if (score >= 3) {
        message = "✨ TRÈS BIEN ! Tu te souviens de l'essentiel ! C'est tellement touchant que tu gardes ces beaux moments en mémoire. Continue comme ça mon amour !";
        emoji = "💕💕";
    } else {
        message = "😊 PAS MAL ! Tu as encore quelques choses à apprendre sur nous, mais c'est l'occasion de créer encore plus de souvenirs ensemble. Je t'aime !";
        emoji = "💝";
    }
    
    resultContainer.innerHTML = `
        <h3><i class="fas fa-trophy"></i> Résultat du Quiz</h3>
        <div class="score-display">
            <div class="final-score">${score}/${totalQuestions}</div>
            <p>${message}</p>
            <div class="result-emoji">${emoji}</div>
            <p class="result-note">Merci d'avoir joué, mon amour ! Chaque réponse venait du cœur.</p>
        </div>
    `;
    
    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({ behavior: 'smooth' });
    
    // Envoyer des cœurs
    createFloatingHearts(10);
}

// ===== MUSIQUE PLAYER =====
function initMusicPlayer() {
    const audioPlayer = document.getElementById('loveSong');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (!audioPlayer) return;
    
    playBtn.addEventListener('click', function() {
        audioPlayer.play();
        playBtn.style.display = 'none';
        pauseBtn.style.display = 'flex';
        showNotification("🎵 Notre chanson commence...");
    });
    
    pauseBtn.addEventListener('click', function() {
        audioPlayer.pause();
        playBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
    });
    
    volumeSlider.addEventListener('input', function() {
        audioPlayer.volume = this.value / 100;
    });
    
    // Changer l'info de la chanson (à personnaliser)
    document.getElementById('songTitle').textContent = "Notre Chanson Spéciale";
    document.getElementById('songArtist').textContent = "L'artiste de notre amour";
    
    // Événements audio
    audioPlayer.addEventListener('play', function() {
        document.querySelector('.music-note').innerHTML = '<i class="fas fa-heart"></i> Écoute, et pense à nous...';
    });
    
    audioPlayer.addEventListener('ended', function() {
        playBtn.style.display = 'flex';
        pauseBtn.style.display = 'none';
        document.querySelector('.music-note').innerHTML = '<i class="fas fa-redo"></i> Réécoute si tu veux revivre ce moment...';
    });
}

// ===== GALERIE INTERACTIVE =====
function initGallery() {
    const addMemoryBtn = document.getElementById('addMemoryBtn');
    
    if (addMemoryBtn) {
        addMemoryBtn.addEventListener('click', function() {
            showNotification("📸 Plus de souvenirs à venir bientôt avec toi, mon amour !");
            this.innerHTML = '<i class="fas fa-heart"></i> Plus de photos bientôt...';
            this.disabled = true;
            
            // Animation
            this.style.animation = 'pulse 1s 3';
            setTimeout(() => {
                this.style.animation = '';
            }, 3000);
        });
    }
    
    // Effet au survol des images
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
}

// ===== BOUTONS SURPRISE =====
function initSurpriseButtons() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const confettiBtn = document.getElementById('confettiBtn');
    const loveMessageBtn = document.getElementById('loveMessageBtn');
    
    // Bouton surprise principal
    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', function() {
            launchConfetti();
            showNotification("🎁 Surprise ! Je t'aime plus que tout, Murielle !");
            createFloatingHearts(15);
            
            // Animation du bouton
            this.innerHTML = '<i class="fas fa-heart"></i> Tu es la plus belle surprise de ma vie !';
            this.style.background = 'linear-gradient(135deg, #ff8e53, #d46bff)';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-gift"></i> Encore une surprise ?';
                this.style.background = '';
            }, 3000);
        });
    }
    
    // Bouton confettis
    if (confettiBtn) {
        confettiBtn.addEventListener('click', launchConfetti);
    }
    
    // Bouton message secret
    if (loveMessageBtn) {
        loveMessageBtn.addEventListener('click', function() {
            document.getElementById('secretModal').style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
}

// ===== MODAL MESSAGE SECRET =====
function initModal() {
    const modal = document.getElementById('secretModal');
    const closeBtn = document.querySelector('.close-modal');
    const saveBtn = document.getElementById('saveMessageBtn');
    
    if (!modal) return;
    
    // Fermer modal
    closeBtn.addEventListener('click', closeModal);
    
    // Fermer en cliquant à l'extérieur
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Bouton enregistrer
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-check"></i> Message gardé dans ton cœur';
            this.disabled = true;
            showNotification("💌 Message enregistré dans nos mémoires pour toujours...");
            
            setTimeout(() => {
                closeModal();
            }, 2000);
        });
    }
}

function closeModal() {
    document.getElementById('secretModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== EFFETS VISUELS =====

// Confettis
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiCount = 150;
    const confetti = [];
    
    // Créer les confettis
    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 10 + 5,
            d: Math.random() * 5 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`,
            tilt: Math.random() * 10 - 10,
            tiltAngleIncrement: Math.random() * 0.05 + 0.05,
            tiltAngle: 0
        });
    }
    
    let animationId;
    
    function drawConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.lineWidth = c.d;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r);
            ctx.stroke();
            
            c.tiltAngle += c.tiltAngleIncrement;
            c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.x += Math.sin(c.d);
            c.tilt = Math.sin(c.tiltAngle) * 15;
            
            // Réinitialiser si le confetti sort de l'écran
            if (c.y > canvas.height) {
                confetti[i] = {
                    x: Math.random() * canvas.width,
                    y: -20,
                    r: c.r,
                    d: c.d,
                    color: c.color,
                    tilt: c.tilt,
                    tiltAngleIncrement: c.tiltAngleIncrement,
                    tiltAngle: c.tiltAngle
                };
            }
        });
        
        animationId = requestAnimationFrame(drawConfetti);
        
        // Arrêter après 5 secondes
        setTimeout(() => {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 5000);
    }
    
    drawConfetti();
}

// Cœurs flottants
function createFloatingHearts(count) {
    const container = document.querySelector('.container');
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.position = 'fixed';
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.top = '100vh';
        heart.style.fontSize = `${Math.random() * 20 + 15}px`;
        heart.style.color = `hsl(${Math.random() * 360}, 100%, 65%)`;
        heart.style.opacity = '0.7';
        heart.style.zIndex = '999';
        heart.style.pointerEvents = 'none';
        
        container.appendChild(heart);
        
        // Animation
        const animation = heart.animate([
            { transform: 'translateY(0) scale(1)', opacity: 0.7 },
            { transform: `translateY(-${window.innerHeight}px) scale(0.5)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
        });
        
        // Supprimer après l'animation
        animation.onfinish = () => heart.remove();
    }
}

// ===== NOTIFICATIONS =====
function showNotification(message) {
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #ff6b9d, #ff8e53);
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// ===== EFFETS DE SCROLL =====
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    // Effet parallaxe léger sur l'héro
    const photoFrame = document.querySelector('.photo-frame');
    if (photoFrame && scrolled < 500) {
        photoFrame.style.transform = `translateY(${rate}px)`;
    }
});

// ===== REDIMENSIONNEMENT =====
window.addEventListener('resize', function() {
    // Redimensionner le canvas confettis
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// ===== EFFET TAP HEART =====
document.addEventListener('click', function(e) {
    // Créer un petit cœur au clic
    if (Math.random() > 0.7) { // 30% de chance
        const heart = document.createElement('div');
        heart.innerHTML = '<i class="fas fa-heart"></i>';
        heart.style.position = 'fixed';
        heart.style.left = `${e.clientX}px`;
        heart.style.top = `${e.clientY}px`;
        heart.style.fontSize = '20px';
        heart.style.color = '#ff6b9d';
        heart.style.opacity = '0.8';
        heart.style.zIndex = '9999';
        heart.style.pointerEvents = 'none';
        heart.style.transform = 'translate(-50%, -50%)';
        
        document.body.appendChild(heart);
        
        // Animation
        heart.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 0.8 },
            { transform: 'translate(-50%, -100px) scale(0.5)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        setTimeout(() => heart.remove(), 1000);
    }
});

// ===== PERSONNALISATION DU QUIZ =====
// Idées supplémentaires pour le quiz (à ajouter si tu veux)
const quizIdeas = [
    "Quel est ton plat préféré que je cuisine pour toi ?",
    "Où aimerais-tu qu'on voyage ensemble ?",
    "Quel est le film que tu préfères regarder avec moi ?",
    "Quelle est ta chanson préférée pour danser avec moi ?",
    "Quel est le cadeau que je t'ai offert que tu préfères ?",
    "Quelle est la première chose que tu as remarquée chez moi ?",
    "Quel est ton moment de la journée préféré avec moi ?",
    "Si on était un couple célèbre, on serait...",
    "Quelle est la plus belle qualité que tu vois en moi ?",
    "Quel surnom tu aimerais que je te donne ?"
];

// Fonction pour changer les questions dynamiquement
function refreshQuizIdeas() {
    console.log("Idées pour le quiz :", quizIdeas);
    // Tu peux utiliser ces idées pour modifier les questions
}


// ===== CORRECTION DU FOOTER DYNAMIQUE =====
function adjustFooter() {
    const footer = document.querySelector('footer');
    const container = document.querySelector('.container');
    
    if (!footer || !container) return;
    
    // Calculer si le contenu est plus court que la fenêtre
    const windowHeight = window.innerHeight;
    const containerHeight = container.offsetHeight;
    const footerHeight = footer.offsetHeight;
    
    if (containerHeight + footerHeight < windowHeight) {
        // Si le contenu est court, forcer le footer en bas
        footer.style.position = 'fixed';
        footer.style.bottom = '0';
        footer.style.left = '0';
        footer.style.right = '0';
    } else {
        // Si le contenu est long, laisser le footer normal
        footer.style.position = 'static';
    }
}

// Exécuter au chargement et au redimensionnement
window.addEventListener('load', adjustFooter);
window.addEventListener('resize', adjustFooter);
window.addEventListener('DOMContentLoaded', adjustFooter);

// Vérifier aussi après le chargement des images
window.addEventListener('load', function() {
    // Attendre que toutes les images soient chargées
    const images = document.querySelectorAll('img');
    let loadedCount = 0;
    
    images.forEach(img => {
        if (img.complete) {
            loadedCount++;
        } else {
            img.addEventListener('load', () => {
                loadedCount++;
                if (loadedCount === images.length) {
                    setTimeout(adjustFooter, 100);
                }
            });
        }
    });
    
    if (loadedCount === images.length) {
        setTimeout(adjustFooter, 100);
    }
});