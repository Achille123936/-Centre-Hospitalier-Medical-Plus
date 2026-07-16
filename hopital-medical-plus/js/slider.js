/* ============================================
   CENTRE HOSPITALIER MÉDICAL PLUS
   Slider d'accueil
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    var slides = document.querySelectorAll('.hero-slide');
    var dots = document.querySelectorAll('.slider-dot');
    var prevBtn = document.querySelector('.slider-arrow.prev');
    var nextBtn = document.querySelector('.slider-arrow.next');

    // Vérifier si le slider existe sur la page
    if (slides.length === 0) return;

    var currentSlide = 0;
    var slideInterval = null;
    var intervalDuration = 5000; // 5 secondes entre chaque slide

    /**
     * Affiche un slide spécifique
     * @param {number} index - L'index du slide à afficher
     */
    function goToSlide(index) {
        // Retirer la classe 'active' de tous les slides et points
        slides.forEach(function (slide) { slide.classList.remove('active'); });
        dots.forEach(function (dot) { dot.classList.remove('active'); });

        // Gérer la boucle
        if (index >= slides.length) index = 0;
        if (index < 0) index = slides.length - 1;

        // Activer le slide et le point correspondant
        slides[index].classList.add('active');
        if (dots[index]) dots[index].classList.add('active');

        currentSlide = index;

        // Manipulation du DOM : mettre à jour un indicateur de progression
        updateProgressBar(index, slides.length);
    }

    /**
     * Met à jour la barre de progression du slider
     * @param {number} current - Index actuel
     * @param {number} total - Nombre total de slides
     */
    function updateProgressBar(current, total) {
        var bar = document.querySelector('.slider-progress-bar');
        if (bar) {
            var percent = ((current + 1) / total) * 100;
            bar.style.width = percent + '%';
        }
    }

    /**
     * Passe au slide suivant
     */
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    /**
     * Passe au slide précédent
     */
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    /**
     * Démarre le défilement automatique
     */
    function startAutoSlide() {
        stopAutoSlide();
        slideInterval = setInterval(nextSlide, intervalDuration);
    }

    /**
     * Arrête le défilement automatique
     */
    function stopAutoSlide() {
        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    // Événements sur les flèches
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            nextSlide();
            startAutoSlide(); // Redémarrer le timer
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            prevSlide();
            startAutoSlide();
        });
    }

    // Événements sur les points
    dots.forEach(function (dot, index) {
        dot.addEventListener('click', function () {
            goToSlide(index);
            startAutoSlide();
        });
    });

    // Support du swipe tactile
    var touchStartX = 0;
    var touchEndX = 0;
    var slider = document.querySelector('.hero-slider');

    if (slider) {
        slider.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoSlide();
        }, { passive: true });

        slider.addEventListener('touchend', function (e) {
            touchEndX = e.changedTouches[0].screenX;
            var diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            startAutoSlide();
        }, { passive: true });
    }

    // Mettre en pause au survol de la souris
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }

    // Initialisation
    goToSlide(0);
    startAutoSlide();

});