/* NAVIGATION: Menüs per Klick öffnen und schließen */

/* Alle Untermenüs schließen, optional mit einer Ausnahme */
function closeSubmenus(except = null) {
    document.querySelectorAll('.main-nav li.open').forEach((item) => {
        if (item !== except) {
            item.classList.remove('open');
            item.querySelector('button').setAttribute('aria-expanded', 'false');
        }
    });
}

/* Klicks auf Dokumentebene abfangen: gilt auch für nachgeladenes HTML */
document.addEventListener('click', (event) => {
    /* Menüsymbol (☰): gesamtes Menü ein- oder ausblenden */
    const toggle = event.target.closest('.nav-toggle');
    if (toggle) {
        const isOpen = document.querySelector('.main-nav').classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        closeSubmenus();
        return;
    }

    /* Hauptmenüpunkt: eigenes Untermenü umschalten, andere schließen */
    const button = event.target.closest('.main-nav li > button');
    if (button) {
        const item = button.parentElement;
        closeSubmenus(item);
        const isOpen = item.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
        return;
    }

    /* Klick außerhalb: alle Untermenüs schließen */
    closeSubmenus();
});

/* Escape-Taste: alle Untermenüs schließen */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeSubmenus();
    }
});
