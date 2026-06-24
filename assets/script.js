/* Finace Docs Hub - Multi-language Script */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Detect language preference: localStorage -> browser language
    let currentLang = localStorage.getItem('finace-lang');

    if (!currentLang) {
        const userLang = navigator.language || navigator.userLanguage;
        currentLang = userLang.toLowerCase().startsWith('en') ? 'en' : 'pt';
    }

    // 2. Set initial language (Sync UI with localStorage)
    setLanguage(currentLang, false);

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

    // 4. Setup Google Play Button Modal Event Listener
    const btnGooglePlay = document.getElementById('btn-google-play');
    const modal = document.getElementById('download-modal');
    const closeModal = document.getElementById('close-modal');

    if (btnGooglePlay && modal) {
        btnGooglePlay.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling background
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// 5. Listen for storage changes in other tabs
window.addEventListener('storage', (event) => {
    if (event.key === 'finace-lang' && event.newValue) {
        setLanguage(event.newValue, false);
    }
});

/**
 * Updates the document language classes and saves preference.
 * @param {string} lang - 'pt' or 'en'
 * @param {boolean} save - whether to explicitly write to localStorage
 */
function setLanguage(lang, save = true) {
    if (!lang) return;

    const htmlElement = document.documentElement;
    htmlElement.classList.remove('lang-pt', 'lang-en');
    htmlElement.classList.add('lang-' + lang);
    htmlElement.setAttribute('lang', lang);

    if (save) {
        try {
            localStorage.setItem('finace-lang', lang);
        } catch (e) {
            // Silently fail if localStorage is restricted
        }
    }
}
