/* FOTOSLIDER: Swiper starten, sobald das HTML nachgeladen ist */
document.addEventListener('includes:loaded', () => {
    new Swiper('.hero-swiper', {
        /* Endlosschleife */
        loop: true,

        /* Automatischer Wechsel alle 5 Sekunden */
        autoplay: {
            delay: 5000,
        },

        /* Anklickbare Punkte */
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        /* Pfeile für vor und zurück */
        navigation: {
            prevEl: '.swiper-button-prev',
            nextEl: '.swiper-button-next',
        },
    });
});
