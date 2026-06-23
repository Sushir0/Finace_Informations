/* Finace Docs Hub - Multi-language Script */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Detect language preference: URL param -> localStorage -> browser language
    const urlParams = new URLSearchParams(window.location.search);
    let currentLang = urlParams.get('lang');

    if (!currentLang) {
        try {
            currentLang = localStorage.getItem('finace-lang');
        } catch (e) {
            console.warn('localStorage is restricted:', e);
        }
    }

    if (!currentLang) {
        const userLang = navigator.language || navigator.userLanguage;
        currentLang = userLang.toLowerCase().startsWith('en') ? 'en' : 'pt';
    }

    // 2. Set initial language
    setLanguage(currentLang);

    // 3. Setup toggle event listeners
    const btnPt = document.getElementById('btn-pt');
    const btnEn = document.getElementById('btn-en');

    if (btnPt) {
        btnPt.addEventListener('click', (e) => {
            e.preventDefault();
            setLanguage('pt');
        });
    }
    if (btnEn) {
        btnEn.addEventListener('click', (e) => {
            e.preventDefault();
            setLanguage('en');
        });
    }

    // 4. Setup Google Play Button Toast Event Listener
    const btnGooglePlay = document.getElementById('btn-google-play');
    const playStoreToast = document.getElementById('play-store-toast');
    let toastTimeout = null;

    if (btnGooglePlay && playStoreToast) {
        btnGooglePlay.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Show toast
            playStoreToast.classList.add('show');
            
            // Clear existing timeout if clicked repeatedly
            if (toastTimeout) {
                clearTimeout(toastTimeout);
            }
            
            // Auto hide after 4 seconds
            toastTimeout = setTimeout(() => {
                playStoreToast.classList.remove('show');
            }, 4000);
        });
    }
});

/**
 * Updates the document language classes, saves preference, and updates internal links.
 * @param {string} lang - 'pt' or 'en'
 */
function setLanguage(lang) {
    const htmlElement = document.documentElement;
    if (lang === 'en') {
        htmlElement.classList.remove('lang-pt');
        htmlElement.classList.add('lang-en');
        htmlElement.setAttribute('lang', 'en');
    } else {
        htmlElement.classList.remove('lang-en');
        htmlElement.classList.add('lang-pt');
        htmlElement.setAttribute('lang', 'pt');
    }

    try {
        localStorage.setItem('finace-lang', lang);
    } catch (e) {
        console.warn('localStorage saving is restricted:', e);
    }

    // Update all local internal links to carry over the chosen language
    updateInternalLinks(lang);
}

/**
 * Appends or updates the 'lang' query parameter for all internal relative HTML links.
 * @param {string} lang - 'pt' or 'en'
 */
function updateInternalLinks(lang) {
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        // Match relative paths, .html links, but exclude mailto, anchors, and external urls
        if (href && (href.startsWith('./') || href.endsWith('.html') || (!href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('#')))) {
            try {
                const urlParts = href.split('?');
                const basePath = urlParts[0];
                const params = new URLSearchParams(urlParts[1] || '');
                params.set('lang', lang);
                link.setAttribute('href', `${basePath}?${params.toString()}`);
            } catch (e) {
                console.error('Error updating link href:', e);
            }
        }
    });
}
