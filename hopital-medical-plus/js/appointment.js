/* ============================================
   CENTRE HOSPITALIER MÉDICAL PLUS
   Système de rendez-vous (simulation)
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    var form = document.getElementById('appointmentForm');
    if (!form) return;

    // =============================================
    // DONNÉES SIMULÉES DES MÉDECINS
    // =============================================
    var doctors = [
        { id: 1, name: 'Dr. Jean-Pierre Maurice', specialty: 'Médecine Générale', available: true },
        { id: 2, name: 'Dr. Marie-Claire Duval', specialty: 'Pédiatrie', available: true },
        { id: 3, name: 'Dr. André Louis', specialty: 'Chirurgie Générale', available: true },
        { id: 4, name: 'Dr. Nathalie Pierre', specialty: 'Gynécologie', available: false },
        { id: 5, name: 'Dr. Paul René', specialty: 'Cardiologie', available: true },
        { id: 6, name: 'Dr.Sophie Étienne', specialty: 'Dermatologie', available: true },
        { id: 7, name: 'Dr. Michel François', specialty: 'Orthopédie', available: true },
        { id: 8, name: 'Dr. Isabelle Thomas', specialty: 'Radiologie', available: true }
    ];

    // Créneaux horaires disponibles
    var timeSlots = [
        '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
        '16:00', '16:30'
    ];

    // =============================================
    // ÉTAPES DU FORMULAIRE
    // =============================================
    var currentStep = 1;
    var totalSteps = 3;

    var stepIndicators = document.querySelectorAll('.step-item');
    var stepPanels = document.querySelectorAll('.form-step');
    var nextBtns = document.querySelectorAll('.btn-next-step');
    var prevBtns = document.querySelectorAll('.btn-prev-step');

    /**
     * Affiche l'étape demandée du formulaire
     * @param {number} step - Le numéro de l'étape (1-3)
     */
    function showStep(step) {
        // Masquer toutes les étapes
        stepPanels.forEach(function (panel) {
            panel.style.display = 'none';
        });

        // Afficher l'étape demandée
        var activePanel = document.getElementById('step' + step);
        if (activePanel) activePanel.style.display = 'block';

        // Mettre à jour les indicateurs
        stepIndicators.forEach(function (indicator, index) {
            if (index < step) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });

        currentStep = step;
    }

    // Boutons suivant
    nextBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (currentStep < totalSteps) {
                // Validation basique de l'étape actuelle
                if (validateStep(currentStep)) {
                    // Si on passe à l'étape 2, générer les créneaux
                    if (currentStep === 1 && this.getAttribute('data-to') === '2') {
                        generateTimeSlots();
                    }
                    showStep(currentStep + 1);
                }
            }
        });
    });

    // Boutons précédent
    prevBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (currentStep > 1) {
                showStep(currentStep - 1);
            }
        });
    });

    /**
     * Valide les champs de l'étape courante
     * @param {number} step - Le numéro de l'étape
     * @returns {boolean} Vrai si l'étape est valide
     */
    function validateStep(step) {
        var stepPanel = document.getElementById('step' + step);
        if (!stepPanel) return true;

        var requiredFields = stepPanel.querySelectorAll('[required]');
        var isValid = true;

        requiredFields.forEach(function (field) {
            if (!field.value.trim()) {
                field.style.borderColor = '#ef476f';
                isValid = false;

                // Retirer le style d'erreur au focus
                field.addEventListener('focus', function () {
                    this.style.borderColor = '';
                }, { once: true });
            }
        });

        if (!isValid) {
            window.showToast('Veuillez remplir tous les champs obligatoires.', 'error');
        }

        return isValid;
    }

    // =============================================
    // PEUPLER LE MENU DÉROULANT DES MÉDECINS
    // =============================================

    var doctorSelect = document.getElementById('doctorSelect');
    if (doctorSelect) {
        doctors.forEach(function (doc) {
            var option = document.createElement('option');
            option.value = doc.id;
            option.textContent = doc.name + ' — ' + doc.specialty;
            if (!doc.available) option.disabled = true;
            doctorSelect.appendChild(option);
        });
    }

    // =============================================
    // GÉNÉRER LES CRÉNEAUX HORAIRES
    // =============================================

    /**
     * Génère et affiche les créneaux horaires disponibles
     * Certains créneaux sont marqués comme indisponibles (simulation)
     */
    function generateTimeSlots() {
        var container = document.getElementById('timeSlotsContainer');
        if (!container) return;

        // Vider le conteneur
        container.innerHTML = '';

        // Créer les éléments de créneau
        timeSlots.forEach(function (slot) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'time-slot';
            btn.textContent = slot;

            // Simuler des créneaux indisponibles (aléatoire)
            var isUnavailable = Math.random() < 0.2;
            if (isUnavailable) {
                btn.classList.add('unavailable');
            } else {
                btn.addEventListener('click', function () {
                    // Désélectionner les autres
                    container.querySelectorAll('.time-slot').forEach(function (s) {
                        s.classList.remove('selected');
                    });
                    this.classList.add('selected');
                    document.getElementById('selectedTime').value = slot;
                });
            }

            container.appendChild(btn);
        });
    }

    // =============================================
    // SOUMISSION DU FORMULAIRE
    // =============================================

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Récupérer toutes les données du formulaire
        var formData = {
            patient: document.getElementById('patientName').value,
            phone: document.getElementById('patientPhone').value,
            email: document.getElementById('patientEmail').value,
            doctor: document.getElementById('doctorSelect').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('selectedTime').value,
            reason: document.getElementById('appointmentReason').value
        };

        // Vérifier qu'un créneau est sélectionné
        if (!formData.time) {
            window.showToast('Veuillez sélectionner un créneau horaire.', 'error');
            return;
        }

        // Ajouter le rendez-vous via la fonction globale
        var newAppointment = window.addAppointment(formData);

        // Afficher la confirmation
        showConfirmation(newAppointment);

        // Réinitialiser le formulaire
        form.reset();
        showStep(1);
    });

    /**
     * Affiche un écran de confirmation de rendez-vous
     * Crée dynamiquement les éléments du DOM
     * @param {Object} appointment - Les données du rendez-vous
     */
    function showConfirmation(appointment) {
        // Créer le conteneur de confirmation
        var modal = document.createElement('div');
        modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;' +
            'background:rgba(0,0,0,0.6);z-index:3000;display:flex;align-items:center;' +
            'justify-content:center;backdrop-filter:blur(5px);';

        var card = document.createElement('div');
        card.style.cssText = 'background:white;border-radius:16px;padding:40px;max-width:500px;' +
            'width:90%;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.3);' +
            'transform:scale(0.8);opacity:0;transition:all 0.4s ease;';

        card.innerHTML = '<div style="width:80px;height:80px;background:linear-gradient(135deg,#06d6a0,#05b88a);' +
            'border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;' +
            'font-size:2rem;color:white;">&#10003;</div>' +
            '<h2 style="color:#1a1a2e;margin-bottom:10px;font-size:1.5rem;">Rendez-vous confirmé !</h2>' +
            '<p style="color:#6c757d;margin-bottom:20px;line-height:1.7;">' +
            'Votre rendez-vous a été enregistré avec succès.</p>' +
            '<div style="background:#f8f9fa;border-radius:12px;padding:20px;margin-bottom:25px;text-align:left;">' +
            '<p style="margin:8px 0;color:#495057;"><strong>Médecin :</strong> ' +
            (document.getElementById('doctorSelect').selectedOptions[0] ? document.getElementById('doctorSelect').selectedOptions[0].textContent : '') + '</p>' +
            '<p style="margin:8px 0;color:#495057;"><strong>Date :</strong> ' + appointment.date + '</p>' +
            '<p style="margin:8px 0;color:#495057;"><strong>Heure :</strong> ' + appointment.time + '</p>' +
            '<p style="margin:8px 0;color:#495057;"><strong>Patient :</strong> ' + appointment.patient + '</p>' +
            '</div>' +
            '<button style="padding:12px 30px;background:linear-gradient(135deg,#0d6efd,#0a58ca);' +
            'color:white;border:none;border-radius:8px;font-size:1rem;cursor:pointer;font-weight:600;">Fermer</button>';

        modal.appendChild(card);
        document.body.appendChild(modal);

        // Animation d'entrée
        setTimeout(function () {
            card.style.transform = 'scale(1)';
            card.style.opacity = '1';
        }, 50);

        // Fermer la modale
        var closeBtn = card.querySelector('button');
        closeBtn.addEventListener('click', function () {
            card.style.transform = 'scale(0.8)';
            card.style.opacity = '0';
            modal.style.opacity = '0';
            setTimeout(function () { modal.remove(); }, 400);
        });

        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeBtn.click();
            }
        });

        window.showToast('Rendez-vous confirmé avec succès !', 'success');
    }

});