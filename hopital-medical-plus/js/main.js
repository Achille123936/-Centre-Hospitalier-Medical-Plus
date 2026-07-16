/* ============================================
   CENTRE HOSPITALIER MÉDICAL PLUS
   Script principal - Navigation, DOM, utilitaires
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // =============================================
    // 1. NAVIGATION RESPONSIVE
    // =============================================

    const hamburger = document.querySelector('.hamburger');
    const navMobile = document.querySelector('.nav-mobile');
    const overlay = document.querySelector('.overlay');

    // Toggle du menu mobile
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            this.classList.toggle('active');
            navMobile.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Fermer le menu en cliquant sur l'overlay
    if (overlay) {
        overlay.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMobile.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Fermer le menu en cliquant sur un lien
    const mobileLinks = document.querySelectorAll('.nav-mobile a');
    mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMobile.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Sous-menus mobile
    const mobileMenuToggles = document.querySelectorAll('.mobile-menu-toggle');
    mobileMenuToggles.forEach(function (toggle) {
        toggle.addEventListener('click', function (e) {
            e.preventDefault();
            const submenu = this.nextElementSibling;
            if (submenu) {
                submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
                this.querySelector('.arrow').textContent = submenu.style.display === 'block' ? '▲' : '▼';
            }
        });
    });

    // =============================================
    // 2. EN-TÊTE FIXE AU DÉFILEMENT
    // =============================================

    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // =============================================
    // 3. BOUTON RETOUR EN HAUT
    // =============================================

    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =============================================
    // 4. LIEN ACTIF DANS LA NAVIGATION
    // =============================================

    // Déterminer la page actuelle
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-desktop a, .nav-mobile a');
    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // =============================================
    // 5. MANIPULATION DU DOM - CRÉER DES ÉLÉMENTS
    // =============================================

    // Créer et insérer un élément de notification toast
    function showToast(message, type) {
        // Supprimer l'ancien toast s'il existe
        const oldToast = document.querySelector('.toast');
        if (oldToast) oldToast.remove();

        // Créer le nouvel élément toast
        var toast = document.createElement('div');
        toast.className = 'toast ' + (type || '');
        toast.textContent = message;
        document.body.appendChild(toast);

        // Afficher le toast avec un délai
        setTimeout(function () { toast.classList.add('show'); }, 50);

        // Masquer après 3 secondes
        setTimeout(function () {
            toast.classList.remove('show');
            setTimeout(function () { toast.remove(); }, 400);
        }, 3000);
    }

    // Exposer la fonction showToast globalement
    window.showToast = showToast;

    // =============================================
    // 6. GESTION DES FORMULAIRES
    // =============================================

    // Validation de formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Récupérer les valeurs des champs
            var name = document.getElementById('contactName').value.trim();
            var email = document.getElementById('contactEmail').value.trim();
            var subject = document.getElementById('contactSubject').value.trim();
            var message = document.getElementById('contactMessage').value.trim();

            // Validation basique
            if (!name || !email || !subject || !message) {
                showToast('Veuillez remplir tous les champs.', 'error');
                return;
            }

            // Validation du format email
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showToast('Veuillez entrer une adresse email valide.', 'error');
                return;
            }

            // Simulation d'envoi
            var submitBtn = this.querySelector('button[type="submit"]');
            var originalText = submitBtn.textContent;
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;

            setTimeout(function () {
                showToast('Message envoyé avec succès ! Nous vous répondrons bientôt.', 'success');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // =============================================
    // 7. GALERIE - FILTRES PAR CATÉGORIE
    // =============================================

    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            // Mettre à jour le bouton actif
            filterBtns.forEach(function (b) { b.classList.remove('active'); });
            this.classList.add('active');

            var filter = this.getAttribute('data-filter');

            // Filtrer les éléments de la galerie
            galleryItems.forEach(function (item) {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'page-enter 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // =============================================
    // 8. GALERIE - MODAL LIGHTBOX
    // =============================================

    const galleryModal = document.querySelector('.gallery-modal');
    const modalImg = document.querySelector('.gallery-modal img');
    const modalClose = document.querySelector('.gallery-modal .modal-close');

    galleryItems.forEach(function (item) {
        item.addEventListener('click', function () {
            var img = this.querySelector('img');
            if (img && galleryModal && modalImg) {
                modalImg.src = img.src;
                modalImg.alt = img.alt;
                galleryModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', function () {
            galleryModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (galleryModal) {
        galleryModal.addEventListener('click', function (e) {
            if (e.target === galleryModal) {
                galleryModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // =============================================
    // 9. ANIMATIONS AU SCROLL (INTERSECTION OBSERVER)
    // =============================================

    var animateElements = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        animateElements.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        // Fallback : tout afficher si IntersectionObserver n'est pas supporté
        animateElements.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // =============================================
    // 10. COMPTEURS ANIMÉS
    // =============================================

    var statNumbers = document.querySelectorAll('.stat-number[data-count]');

    if (statNumbers.length > 0) {
        var statsObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(function (el) {
            statsObserver.observe(el);
        });
    }

    /**
     * Anime un compteur de 0 jusqu'à sa valeur cible
     * @param {HTMLElement} element - L'élément contenant le compteur
     */
    function animateCounter(element) {
        var target = parseInt(element.getAttribute('data-count'), 10);
        var suffix = element.getAttribute('data-suffix') || '';
        var duration = 2000; // Durée de l'animation en ms
        var start = 0;
        var startTime = null;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            // Fonction d'accélération (easeOutQuart)
            var ease = 1 - Math.pow(1 - progress, 4);
            var current = Math.floor(ease * target);
            element.textContent = current.toLocaleString('fr-FR') + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                element.textContent = target.toLocaleString('fr-FR') + suffix;
            }
        }

        requestAnimationFrame(step);
    }

    // =============================================
    // 11. PARALLAXE LÉGER SUR LES BANNIÈRES
    // =============================================

    var parallaxBgs = document.querySelectorAll('.parallax-bg');

    if (parallaxBgs.length > 0) {
        window.addEventListener('scroll', function () {
            var scrollY = window.scrollY;
            parallaxBgs.forEach(function (bg) {
                var speed = bg.getAttribute('data-speed') || 0.3;
                bg.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
            });
        });
    }

    // =============================================
    // 12. SMOOTH SCROLL POUR LES ANCRES
    // =============================================

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                e.preventDefault();
                var target = document.querySelector(targetId);
                if (target) {
                    var headerOffset = 80;
                    var elementPosition = target.getBoundingClientRect().top;
                    var offsetPosition = elementPosition + window.scrollY - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            }
        });
    });

    // =============================================
    // 13. NAVIGATION AU CLAVIER
    // =============================================

    // Fermer les modals avec Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            // Fermer la galerie
            if (galleryModal && galleryModal.classList.contains('active')) {
                galleryModal.classList.remove('active');
                document.body.style.overflow = '';
            }
            // Fermer le menu mobile
            if (navMobile && navMobile.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMobile.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    // =============================================
    // 14. GESTION DES DONNÉES EN MÉMOIRE (sans BDD)
    // =============================================

    /**
     * Stockage local des rendez-vous (simulation)
     * Utilise un tableau en mémoire pour stocker les rendez-vous
     */
    window.appointments = JSON.parse(localStorage.getItem('hospital_appointments') || '[]');

    /**
     * Sauvegarder les rendez-vous dans le localStorage
     */
    function saveAppointments() {
        localStorage.setItem('hospital_appointments', JSON.stringify(window.appointments));
    }

    window.saveAppointments = saveAppointments;

    /**
     * Ajouter un nouveau rendez-vous
     * @param {Object} appointment - Les données du rendez-vous
     */
    function addAppointment(appointment) {
        appointment.id = Date.now();
        appointment.createdAt = new Date().toISOString();
        window.appointments.push(appointment);
        saveAppointments();
        return appointment;
    }

    window.addAppointment = addAppointment;

});