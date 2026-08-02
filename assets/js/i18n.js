/**
 * i18n Module - Internationalization support
 * Supports zh-CN (Chinese) and en (English)
 */

let currentLang = localStorage.getItem('site-lang') || 'zh-CN';

function t(key) {
    return TRANSLATIONS[currentLang]?.[key] || TRANSLATIONS['zh-CN']?.[key] || key;
}

function switchLang(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem('site-lang', lang);
    applyLanguage();
    updateLangToggle();
}

function applyLanguage() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const text = t(key);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = text;
        } else if (el.tagName === 'META' && el.hasAttribute('content')) {
            el.content = text;
        } else {
            // Preserve inner HTML structure (like icons) if present
            const childTextNodes = [];
            el.childNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                    childTextNodes.push(node);
                }
            });
            if (childTextNodes.length === 1) {
                childTextNodes[0].textContent = text;
            } else if (childTextNodes.length === 0 && !el.querySelector('*')) {
                el.textContent = text;
            } else if (childTextNodes.length === 0) {
                // Element has children but no text node - prepend
                el.insertBefore(document.createTextNode(text), el.firstChild);
            } else {
                // Multiple text nodes - find and replace
                childTextNodes.forEach(node => {
                    if (node.textContent.trim()) {
                        node.textContent = text;
                    }
                });
            }
        }
    });

    // Update placeholders for elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    // Update page title
    document.title = t('site_title');

    // Re-render dynamic content
    renderSkills();
    renderProjects();
    renderExperience();
    renderBlog();
    updateTypingTexts();

    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
}

function updateLangToggle() {
    const label = document.getElementById('langLabel');
    if (label) {
        label.textContent = currentLang === 'zh-CN' ? 'EN' : '中';
    }
}
