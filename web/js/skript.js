document.addEventListener('DOMContentLoaded', function () {

    // ---- Desktop: Pin ----
    document.querySelectorAll('.werk__pin').forEach(function (pin) {
        pin.addEventListener('click', function (e) {
            e.stopPropagation();
            const medien = pin.closest('.werk__medien');
            medien.classList.toggle('is-pinned');
        });
    });

    // ---- Mobile erkennen per CSS ----
    // Wir prüfen ob .werk__mobil position:fixed hat
    // (das ist nur auf Mobile so gesetzt)
    function isMobileLayout() {
        const mobil = document.querySelector('.werk__mobil');
        if (!mobil) return false;
        return window.getComputedStyle(mobil).position === 'fixed';
    }

    // Tap auf Bühne → Daten zeigen
    document.querySelectorAll('.werk__buehne').forEach(function (buehne) {
        buehne.addEventListener('click', function (e) {
            if (!isMobileLayout()) return;
            const mobil = buehne.closest('.werk__mobil');
            if (mobil) mobil.classList.add('zeige-daten');
        });
    });

    // Tap auf Daten → Bild zeigen
    document.querySelectorAll('.werk__snap-daten').forEach(function (snap) {
        snap.addEventListener('click', function (e) {
            if (!isMobileLayout()) return;
            const mobil = snap.closest('.werk__mobil');
            if (mobil) mobil.classList.remove('zeige-daten');
        });
    });

    // ---- Mobile: Swipe zwischen Werken ----
    document.querySelectorAll('.werk__mobil').forEach(function (mobil) {
        let startX = 0;
        let startY = 0;

        mobil.addEventListener('touchstart', function (e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        mobil.addEventListener('touchend', function (e) {
            const deltaX = e.changedTouches[0].clientX - startX;
            const deltaY = e.changedTouches[0].clientY - startY;
            if (Math.abs(deltaX) < 50) return;
            if (Math.abs(deltaY) > Math.abs(deltaX)) return;
            if (mobil.classList.contains('zeige-daten')) return;
            if (deltaX < 0) {
                const weiter = document.querySelector('.werk__blaettern--weiter');
                if (weiter) window.location.href = weiter.href;
            } else {
                const zurueck = document.querySelector('.werk__blaettern--zurueck');
                if (zurueck) window.location.href = zurueck.href;
            }
        }, { passive: true });
    });

});