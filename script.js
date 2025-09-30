// Animation du compte à rebours
function updateCountdown() {
    const countdownElement = document.getElementById('countdown');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Simuler un compte à rebours dynamique
    let currentCount = parseInt(countdownElement.textContent);
    
    // Décrémenter toutes les 5 secondes pour créer l'urgence
    setInterval(() => {
        if (currentCount > 12) {
            currentCount--;
            countdownElement.textContent = currentCount;
        }
    }, 5000);
    
    // Gestion du timer en heures/minutes/secondes
    let totalSeconds = 2 * 3600 + 47 * 60 + 33; // 2h47m33s
    
    setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;
            
            if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
            if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
            if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
        }
    }, 1000);
}

// Fonction de scroll smooth vers la section commande
function scrollToOrder() {
    document.getElementById('order').scrollIntoView({
        behavior: 'smooth'
    });
}

// Animation des éléments au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.benefit-card, .testimonial, .step, .problem-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Gestion du formulaire de commande
function handleOrderForm() {
    const form = document.querySelector('.order-form-inputs');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validation basique
            const inputs = form.querySelectorAll('input[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    input.style.borderColor = '#e74c3c';
                    isValid = false;
                } else {
                    input.style.borderColor = '#27ae60';
                }
            });
            
            if (isValid) {
                // Simulation de redirection vers paiement
                alert('Redirection vers le paiement sécurisé...');
                // Ici vous pourriez rediriger vers Stripe, PayPal, etc.
                // window.location.href = 'https://checkout.stripe.com/...';
            } else {
                alert('Veuillez remplir tous les champs obligatoires.');
            }
        });
    }
}

// Accordéon FAQ
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item h4');
    
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const content = item.nextElementSibling;
            const isOpen = content.style.display === 'block';
            
            // Fermer tous les autres
            faqItems.forEach(otherItem => {
                otherItem.nextElementSibling.style.display = 'none';
            });
            
            // Toggler le current
            content.style.display = isOpen ? 'none' : 'block';
        });
    });
}

// Effet parallax léger sur le hero
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const speed = scrolled * 0.5;
            hero.style.transform = `translateY(${speed}px)`;
        }
    });
}

// Tracking des clics (pour analytics)
function trackClicks() {
    // Tracker les clics sur les CTA
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-order, .cta-nav');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Ici vous pourriez envoyer des données à Google Analytics, Facebook Pixel, etc.
            console.log('CTA clicked:', button.textContent);
            
            // Exemple Google Analytics
            // gtag('event', 'click', {
            //     'event_category': 'CTA',
            //     'event_label': button.textContent
            // });
        });
    });
}

// Popup d'intention de sortie
function exitIntentPopup() {
    let exitIntentShown = false;
    
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0 && !exitIntentShown) {
            exitIntentShown = true;
            
            if (confirm('Attendez ! Bénéficiez de -10% supplémentaires avec le code STAY10. Rester sur la page ?')) {
                // L'utilisateur reste
                // Vous pourriez afficher un code promo ici
            } else {
                // L'utilisateur veut partir
                window.location.href = 'about:blank';
            }
        }
    });
}

// Tests A/B simples
function initABTests() {
    // Test A/B sur le titre principal
    const heroTitle = document.querySelector('.hero h1');
    const variations = [
        'Sculptez et Raffermissez Votre Visage en <span class="highlight">15 Minutes</span>',
        'Transformez Votre Visage en <span class="highlight">15 Minutes</span> Seulement',
        'Retrouvez une Peau Jeune en <span class="highlight">15 Minutes</span> par Jour'
    ];
    
    if (heroTitle && Math.random() > 0.5) {
        const randomVariation = variations[Math.floor(Math.random() * variations.length)];
        heroTitle.innerHTML = randomVariation;
    }
}

// Social proof dynamique
function initSocialProof() {
    const notifications = [
        { name: 'Marie L.', location: 'Paris', action: 'vient de commander RejuvaSculpt Pro™' },
        { name: 'Sophie M.', location: 'Lyon', action: 'a laissé un avis 5 étoiles' },
        { name: 'Claire D.', location: 'Marseille', action: 'vient de commander RejuvaSculpt Pro™' },
        { name: 'Isabelle R.', location: 'Toulouse', action: 'recommande RejuvaSculpt Pro™' }
    ];
    
    // Créer le conteneur de notification
    const notificationContainer = document.createElement('div');
    notificationContainer.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 1000;
        transform: translateX(-400px);
        transition: transform 0.5s ease;
        max-width: 300px;
        border-left: 4px solid #e74c3c;
    `;
    
    document.body.appendChild(notificationContainer);
    
    // Afficher les notifications de façon aléatoire
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% de chance
            const notification = notifications[Math.floor(Math.random() * notifications.length)];
            
            notificationContainer.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 8px; height: 8px; background: #27ae60; border-radius: 50%;"></div>
                    <div>
                        <strong>${notification.name}</strong> à ${notification.location}<br>
                        <span style="font-size: 14px; color: #666;">${notification.action}</span>
                    </div>
                </div>
            `;
            
            // Animer l'apparition
            setTimeout(() => {
                notificationContainer.style.transform = 'translateX(0)';
            }, 100);
            
            // Cacher après 4 secondes
            setTimeout(() => {
                notificationContainer.style.transform = 'translateX(-400px)';
            }, 4000);
        }
    }, 8000);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    animateOnScroll();
    handleOrderForm();
    initFAQ();
    trackClicks();
    initABTests();
    initSocialProof();
    
    // Désactiver le parallax sur mobile pour les performances
    if (window.innerWidth > 768) {
        initParallax();
    }
    
    // Exit intent popup seulement sur desktop
    if (window.innerWidth > 768) {
        setTimeout(exitIntentPopup, 30000); // Après 30 secondes
    }
    
    // Smooth scroll pour tous les liens internes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});