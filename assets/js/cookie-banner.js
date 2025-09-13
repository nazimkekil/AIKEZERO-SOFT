// Cookie Banner JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieSettingsModal = document.getElementById('cookieSettingsModal');
    
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    
    if (!cookieConsent) {
        // Show banner after 1 second
        setTimeout(() => {
            cookieBanner.classList.add('show');
        }, 1000);
    }
    
    // Initialize toggle switches
    initializeCookieToggles();
});

// Accept all cookies
function acceptAllCookies() {
    const preferences = {
        necessary: true,
        functional: true,
        analytics: true,
        marketing: true,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    hideCookieBanner();
    showNotification('Çerez tercihleriniz kaydedildi!', 'success');
}

// Decline all cookies (except necessary)
function declineCookies() {
    const preferences = {
        necessary: true,
        functional: false,
        analytics: false,
        marketing: false,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    hideCookieBanner();
    showNotification('Sadece zorunlu çerezler kabul edildi.', 'info');
}

// Close cookie banner
function closeCookieBanner() {
    hideCookieBanner();
}

// Hide cookie banner
function hideCookieBanner() {
    const cookieBanner = document.getElementById('cookieBanner');
    cookieBanner.classList.remove('show');
}

// Open cookie settings modal
function openCookieSettings() {
    const cookieSettingsModal = document.getElementById('cookieSettingsModal');
    cookieSettingsModal.classList.add('show');
    
    // Load current preferences
    loadCookiePreferences();
}

// Close cookie settings modal
function closeCookieSettings() {
    const cookieSettingsModal = document.getElementById('cookieSettingsModal');
    cookieSettingsModal.classList.remove('show');
}

// Initialize cookie toggles
function initializeCookieToggles() {
    const toggles = document.querySelectorAll('.cookie-category-toggle');
    
    toggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Don't allow disabling necessary cookies
            if (category === 'necessary') {
                return;
            }
            
            this.classList.toggle('active');
        });
    });
}

// Load cookie preferences
function loadCookiePreferences() {
    const preferences = JSON.parse(localStorage.getItem('cookieConsent') || '{}');
    
    const toggles = document.querySelectorAll('.cookie-category-toggle');
    toggles.forEach(toggle => {
        const category = toggle.getAttribute('data-category');
        
        if (preferences[category] === true) {
            toggle.classList.add('active');
        } else if (preferences[category] === false) {
            toggle.classList.remove('active');
        }
    });
}

// Save cookie settings
function saveCookieSettings() {
    const preferences = {
        necessary: true, // Always true
        functional: document.querySelector('[data-category="functional"]').classList.contains('active'),
        analytics: document.querySelector('[data-category="analytics"]').classList.contains('active'),
        marketing: document.querySelector('[data-category="marketing"]').classList.contains('active'),
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    closeCookieSettings();
    hideCookieBanner();
    showNotification('Çerez tercihleriniz kaydedildi!', 'success');
}

// Get cookie preferences
function getCookiePreferences() {
    return JSON.parse(localStorage.getItem('cookieConsent') || '{}');
}

// Check if specific cookie category is allowed
function isCookieCategoryAllowed(category) {
    const preferences = getCookiePreferences();
    return preferences[category] === true;
}

// Show notification (if not already defined)
function showNotification(message, type = 'info') {
    // Check if notification function exists
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
        return;
    }
    
    // Fallback notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const cookieSettingsModal = document.getElementById('cookieSettingsModal');
    if (e.target === cookieSettingsModal) {
        closeCookieSettings();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCookieSettings();
    }
});

// Analytics tracking (only if analytics cookies are accepted)
function trackEvent(eventName, eventData = {}) {
    if (isCookieCategoryAllowed('analytics')) {
        // Add your analytics tracking code here
        console.log('Analytics event:', eventName, eventData);
        
        // Example: Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, eventData);
        }
    }
}

// Marketing tracking (only if marketing cookies are accepted)
function trackMarketingEvent(eventName, eventData = {}) {
    if (isCookieCategoryAllowed('marketing')) {
        // Add your marketing tracking code here
        console.log('Marketing event:', eventName, eventData);
        
        // Example: Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', eventName, eventData);
        }
    }
}

// Initialize analytics and marketing scripts based on preferences
function initializeTrackingScripts() {
    const preferences = getCookiePreferences();
    
    // Initialize analytics if accepted
    if (preferences.analytics) {
        // Add Google Analytics or other analytics scripts here
        console.log('Analytics tracking initialized');
    }
    
    // Initialize marketing if accepted
    if (preferences.marketing) {
        // Add Facebook Pixel or other marketing scripts here
        console.log('Marketing tracking initialized');
    }
}

// Initialize tracking on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTrackingScripts();
});
