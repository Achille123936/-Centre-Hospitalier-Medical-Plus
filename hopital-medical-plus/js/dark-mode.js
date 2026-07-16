/* ============================================
   CENTRE HOSPITALIER MÉDICAL PLUS
   Mode sombre
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    var toggleBtn = document.querySelector('.dark-mode-toggle');

    if (!toggleBtn) return;

    // Récupérer la préférence sauvegardée
    var isDark = localStorage.getItem('dark_mode') === 'true';

    // Appliquer le mode au chargement si nécessaire
    if (isDark) {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '☀️';
    } else {
        toggleBtn.innerHTML = '🌙';
    }

    // Vérifier la préférence système
    if (!localStorage.getItem('dark_mode')) {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark-mode');
            toggleBtn.innerHTML = '☀️';
        }
    }

    // Basculer le mode sombre au clic
    toggleBtn.addEventListener('click', function () {
        document.body.classList.toggle('dark-mode');
        var darkMode = document.body.classList.contains('dark-mode');

        // Mettre à jour l'icône du bouton
        this.innerHTML = darkMode ? '☀️' : '🌙';

        // Sauvegarder la préférence
        localStorage.setItem('dark_mode', darkMode);

        // Manipulation du DOM : créer un indicateur visuel temporaire
        var indicator = document.createElement('div');
        indicator.style.cssText = 'position:fixed;top:80px;right:20px;padding:10px 20px;' +
            'background:' + (darkMode ? '#1a1a2e' : '#ffffff') + ';color:' + (darkMode ? '#e0e0e8' : '#343a40') + ';' +
            'border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.2);z-index:3000;' +
            'font-size:0.9rem;font-weight:600;transform:translateX(120%);transition:transform 0.3s ease;';
        indicator.textContent = darkMode ? 'Mode sombre activé' : 'Mode clair activé';
        document.body.appendChild(indicator);

        // Animation d'entrée
        setTimeout(function () { indicator.style.transform = 'translateX(0)'; }, 50);

        // Suppression après 2 secondes
        setTimeout(function () {
            indicator.style.transform = 'translateX(120%)';
            setTimeout(function () { indicator.remove(); }, 300);
        }, 2000);
    });

});