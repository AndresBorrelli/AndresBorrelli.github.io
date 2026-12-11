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

    //setMenuButtonEvents();

    setNavButtonEvents();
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
function setMenuButtonEvents() {

  const MenuOpenButton = document.getElementById('menu_open_button');
  const MenuCloseButton = document.getElementById('menu_close_button');

  const menu = document.getElementById('main_nav');

  if (!MenuOpenButton || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('open');
    MenuOpenButton.classList.remove('open');
  };

  document.addEventListener('click', (event) => {

    const clickedButton = event.target.closest?.('#menu_open_button');
    
    if (clickedButton) {
      menu.classList.toggle('open');
      MenuOpenButton.classList.toggle('open');
      return;
    }

    const clickedInsideMenu = event.target.closest?.('#nav_items');

    if (clickedInsideMenu) {
      const clickedItem = event.target.closest?.('#nav_items a, #nav_items button');
      if (!clickedItem) return;
    }

    closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!menu.classList.contains('open')) return;
    closeMenu();
    MenuOpenButton.focus();
  });

}
//------------------------------------------------------------------------------
