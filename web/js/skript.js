// Pin-Funktion (Desktop)
document.querySelectorAll('.werk__pin').forEach(function (pin) {
    pin.addEventListener('click', function () {
        const medien = pin.closest('.werk__medien');
        medien.classList.toggle('is-pinned');
    });
});

// Tippen auf Bild (Mobile / Touch)
function isTouchDevice() {
    return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
}

document.querySelectorAll('.werk__medien').forEach(function (medien) {
    medien.addEventListener('click', function (e) {
        // Nur auf Touch-Geräten und nur wenn nicht auf Pin geklickt
        if (!isTouchDevice()) return;
        if (e.target.closest('.werk__pin')) return;
        medien.classList.toggle('is-pinned');
    });
});

// Swipe-Navigation (Mobile)
document.querySelectorAll('.werk__buehne').forEach(function (buehne) {
    let startX = 0;
    let startY = 0;

    buehne.addEventListener('touchstart', function (e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    buehne.addEventListener('touchend', function (e) {
        const deltaX = e.changedTouches[0].clientX - startX;
        const deltaY = e.changedTouches[0].clientY - startY;

        // Nur horizontale Swipes auswerten (nicht versehentliches Scrollen)
        if (Math.abs(deltaX) < 40) return;
        if (Math.abs(deltaY) > Math.abs(deltaX)) return;

        if (deltaX < 0) {
            // Swipe nach links → nächstes Werk
            const weiter = document.querySelector('.werk__blaettern--weiter');
            if (weiter) window.location.href = weiter.href;
        } else {
            // Swipe nach rechts → vorheriges Werk
            const zurueck = document.querySelector('.werk__blaettern--zurueck');
            if (zurueck) window.location.href = zurueck.href;
        }
    }, { passive: true });
});