/**
 * SCRIPT PRINCIPAL - El Mouradi Hotels
 * Optimisé pour performances et UX
 */

// Variables globales
const config = {
    apiUrl: 'https://api.elmouradi.com/v1',
    gaMeasurementId: 'GA_MEASUREMENT_ID',
    enableAnimations: true,
    lazyLoadOffset: 200
};

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initSite();
    initAnalytics();
    initLazyLoading();
    initFilters();
    initChatbot();
    initFormValidation();
    initAccessibility();
});

/**
 * Initialisation générale du site
 */
function initSite() {
    // Menu mobile - Page 126
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            navList.classList.toggle('active');
            
            // Animation des lignes du burger menu
            this.classList.toggle('open');
        });
    }
    
    // Smooth scroll pour ancres internes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Gestion des modales
    initModals();
    
    // Détection des connexions lentes
    detectConnectionSpeed();
}

/**
 * Filtres des hôtels - Page 65
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const hotelCards = document.querySelectorAll('.hotel-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Active/désactive le bouton
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filtre les cartes
            hotelCards.forEach(card => {
                const categories = card.getAttribute('data-categories');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/**
 * Lazy loading des images - Page 89
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: `${config.lazyLoadOffset}px 0px`
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback pour les vieux navigateurs
        lazyImages.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    }
}

/**
 * Chatbot d'assistance - Page 95
 */
function initChatbot() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotContainer = document.querySelector('.chatbot-container');
    
    if (chatbotToggle && chatbotContainer) {
        chatbotToggle.addEventListener('click', function() {
            const isVisible = chatbotContainer.hidden;
            chatbotContainer.hidden = !isVisible;
            this.setAttribute('aria-expanded', isVisible);
            
            if (isVisible) {
                chatbotContainer.style.display = 'block';
                // Focus sur le champ de saisie
                const input = chatbotContainer.querySelector('input');
                if (input) input.focus();
            } else {
                chatbotContainer.style.display = 'none';
            }
        });
    }
    
    // Simulation de réponses du chatbot
    const chatbotResponses = {
        'bonjour': 'Bonjour ! Comment puis-je vous aider pour votre réservation ?',
        'prix': 'Nos prix varient selon la saison et l\'hôtel. Voulez-vous connaître les tarifs pour une destination spécifique ?',
        'annulation': 'Vous pouvez annuler sans frais jusqu\'à 48h avant votre arrivée.',
        'merci': 'Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions.'
    };
}

/**
 * Validation des formulaires - Page 75 (Tunnel de conversion)
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const isValid = validateForm(this);
            
            if (isValid) {
                // Simulation d'envoi
                this.classList.add('loading');
                
                setTimeout(() => {
                    this.classList.remove('loading');
                    showSuccessMessage(this);
                }, 1500);
            }
        });
        
        // Validation en temps réel
        const inputs = form.querySelectorAll('input[required], select[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = field.nextElementSibling;
    
    // Supprime les anciennes erreurs
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }
    
    // Validation basique
    if (!value) {
        showFieldError(field, 'Ce champ est obligatoire');
        return false;
    }
    
    // Validation email
    if (field.type === 'email' && !isValidEmail(value)) {
        showFieldError(field, 'Veuillez entrer un email valide');
        return false;
    }
    
    // Supprime l'état d'erreur
    field.classList.remove('error');
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#e74c3c';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '4px';
    
    field.parentNode.insertBefore(errorElement, field.nextSibling);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showSuccessMessage(form) {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="background:#27ae60; color:white; padding:1rem; border-radius:8px;">
            ✅ Formulaire envoyé avec succès !
        </div>
    `;
    
    form.parentNode.insertBefore(successMessage, form.nextSibling);
    
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

/**
 * Accessibilité - Page 126
 */
function initAccessibility() {
    // Gestion du focus pour les modales
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Ferme les modales ouvertes
            document.querySelectorAll('[aria-modal="true"]').forEach(modal => {
                if (!modal.hidden) {
                    modal.hidden = true;
                    modal.previousElementSibling?.focus();
                }
            });
        }
    });
    
    // Ajout de roles ARIA manquants
    document.querySelectorAll('[role="button"]').forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

/**
 * Analytics - Page 54 (GA4)
 */
function initAnalytics() {
    // Événements de tracking
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('CTA Click', this.textContent.trim(), this.href || 'button');
        });
    });
    
    // Tracking des recherches
    const searchForm = document.querySelector('.search-widget');
    if (searchForm) {
        searchForm.addEventListener('submit', function() {
            const destination = this.querySelector('#destination').value;
            trackEvent('Hotel Search', destination);
        });
    }
    
    // Tracking du scroll (pour taux d'engagement)
    let scrollTracked = false;
    window.addEventListener('scroll', function() {
        if (!scrollTracked && window.scrollY > window.innerHeight * 0.5) {
            trackEvent('Scroll Depth', '50%');
            scrollTracked = true;
        }
    });
}

function trackEvent(action, label, category = 'User Interaction') {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

/**
 * Détection de connexion lente
 */
function detectConnectionSpeed() {
    if ('connection' in navigator) {
        const connection = navigator.connection;
        
        if (connection.saveData || connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
            // Désactive les animations pour les connexions lentes
            config.enableAnimations = false;
            document.body.classList.add('slow-connection');
            
            // Charge les images en basse qualité
            document.querySelectorAll('img[data-low-res]').forEach(img => {
                img.src = img.dataset.lowRes;
            });
        }
    }
}

/**
 * Gestion des modales
 */
function initModals() {
    document.querySelectorAll('[data-modal-target]').forEach(trigger => {
        trigger.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.hidden = false;
                modal.setAttribute('aria-modal', 'true');
                
                // Focus sur le premier élément focusable
                const focusable = modal.querySelector('button, [href], input, select, textarea');
                if (focusable) focusable.focus();
                
                // Fermeture au clic sur le fond
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        this.hidden = true;
                    }
                });
            }
        });
    });
}

/**
 * Optimisation des performances
 */
// Debounce pour les événements resize/scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Utilisation
window.addEventListener('resize', debounce(function() {
    // Logique de redimensionnement
}, 250));

/**
 * Service Worker pour PWA (optionnel)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker enregistré avec succès:', registration.scope);
            })
            .catch(error => {
                console.log('Échec d\'enregistrement du ServiceWorker:', error);
            });
    });
}

// Export pour les modules (si nécessaire)
export { initSite, trackEvent, validateForm };