// -----------------------------------------------------------------------------
//  
// -----------------------------------------------------------------------------

var _sectionsToObserve = [];

var _sectionObserver;

const _sectionObserverOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

var _navItems;

// -----------------------------------------------------------------------------
window.addEventListener('load', function (e) {

    const preferredLang = localStorage.getItem('user-lang');
    const browserLang = navigator.language || navigator.userLanguage;
    const isEnPage = window.location.pathname.includes('index_en.html');

    if ((preferredLang === 'en' || (!preferredLang && browserLang.startsWith('en'))) && !isEnPage) {
        window.location.replace("index_en.html");
    } else if (preferredLang === 'es' && isEnPage) {
        window.location.replace("./");
    }

    var mainElement = document.querySelector('main');

    mainNav = this.document.querySelector('#main_nav');

    _navItems = document.querySelectorAll('.nav-item');

    sectionsObserver();

    var MenuOpenButton = this.document.getElementById('menu_button');

    setLangToggleEvents();

    setNavButtonEvents();

    setMailCopyButtonEvents();
});
//------------------------------------------------------------------------------
function sectionsObserver() {

    _sectionObserver = new IntersectionObserver(sectionObserved, _sectionObserverOptions);

    _sectionsToObserve = document.querySelectorAll('section.main-section');

    for (var i = 0; i < _sectionsToObserve.length; i++) {
        _sectionObserver.observe(_sectionsToObserve[i]);
    }

}
//------------------------------------------------------------------------------
function sectionObserved(entries, observer) {

    var entry = entries[0];

    if (entry.isIntersecting) {
        var section = entry.target;
        for (var i = 0; i < _navItems.length; i++) {
            _navItems[i].classList.remove('active');
        }
        const activeLink = document.querySelector(`.nav-item[href="#${section.id}"]`);

        if (activeLink) {
            activeLink.classList.add("active");
        }
    }
}
// -----------------------------------------------------------------------------
// Forzar cambio de idioma 
//------------------------------------------------------------------------------
function setLangToggleEvents() {

    var langToggle = this.document.getElementById('lang_toggle');

    langToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = e.currentTarget.classList.contains('EN') ? 'en' : 'es';
        toggleLang(lang);
    });
}

// -----------------------------------------------------------------------------
function toggleLang(lang) {

    localStorage.setItem('user-lang', lang);

    const target = (lang === 'en') ? "index_en.html" : "./";

    window.location.replace(target);

}
// -----------------------------------------------------------------------------
// Control del menú
//------------------------------------------------------------------------------
function setNavButtonEvents() {

    document.addEventListener('click', (event) => {
        
        const navCheckbox = document.getElementById('nav_button_check');

        // Si no existe o no está marcado, no hacemos nada
        if (!navCheckbox || !navCheckbox.checked) {
            return;
        }

        if (_navItems && event.target === _navItems) {
            return;
        }

        // Evitamos que al hacer clic en el propio checkbox (o su label asociado) 
        // el evento de documento lo desmarque inmediatamente tras haberlo marcado
        const isClickOnCheckbox = event.target === navCheckbox;
        const isClickOnLabel = event.target.closest('label[for="nav_button_check"]');

        if (!isClickOnCheckbox && !isClickOnLabel) {
            navCheckbox.checked = false;
        }
    });

}
//------------------------------------------------------------------------------
function setMailCopyButtonEvents(textToCopy) {

    var copyButton = document.getElementById('eMailCopy_button');
    
    if (copyButton) {
        copyButton.addEventListener('click', (e) => {
            copyToClipboard('andresborrelli@gmail.com');
        });
    }
}
//------------------------------------------------------------------------------
/**
 * Copia un texto al portapapeles usando Clipboard API con fallback a execCommand.
 * @param {string} text
 * @returns {Promise<boolean>}
 */
async function copyToClipboard(text) {
  if (typeof text !== 'string' || text.length === 0) {
    return false;
  }

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Continúa hacia el fallback si el navegador deniega permisos o falla
    }
  }

  return fallbackCopyText(text);
}

/**
 * Fallback para contextos sin Clipboard API o permisos restringidos.
 * @param {string} text
 * @returns {boolean}
 */
function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';

  document.body.appendChild(textarea);

  const selection = document.getSelection();
  const savedRange = selection && selection.rangeCount > 0
    ? selection.getRangeAt(0)
    : null;

  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
    if (savedRange && selection) {
      selection.removeAllRanges();
      selection.addRange(savedRange);
    }
  }

  return copied;
}
//------------------------------------------------------------------------------
