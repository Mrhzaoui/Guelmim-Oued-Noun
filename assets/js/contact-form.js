/**
 * Contact Form Handler with PHP Backend
 * Handles form validation and AJAX submission
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('contactSuccess');
    const loadingMessage = document.getElementById('contactLoading');
    const submitBtn = document.getElementById('submitBtn');

    /**
     * Email validation
     */
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    /**
     * Phone validation (optional field)
     */
    function validatePhone(phone) {
        if (!phone) return true; // Optional field
        // Allow international formats: +212612345678, 0612345678, etc.
        return /^[\+]?[0-9\s\-\(\)]{10,}$/.test(phone);
    }

    /**
     * Show error message
     */
    function showError(fieldId, message) {
        const errorSpan = document.getElementById(`${fieldId}Error`);
        const input = document.getElementById(fieldId);
        if (errorSpan && input) {
            errorSpan.textContent = message;
            input.setAttribute('aria-invalid', 'true');
            input.classList.add('error');
        }
    }

    /**
     * Clear error message
     */
    function clearError(fieldId) {
        const errorSpan = document.getElementById(`${fieldId}Error`);
        const input = document.getElementById(fieldId);
        if (errorSpan && input) {
            errorSpan.textContent = '';
            input.removeAttribute('aria-invalid');
            input.classList.remove('error');
        }
    }

    /**
     * Clear all errors
     */
    function clearAllErrors() {
        ['contactName', 'contactEmail', 'contactOrganisme', 'contactPhone', 'contactSubject', 'contactMessage'].forEach(clearError);
    }

    /**
     * Show success message
     */
    function showSuccess(message) {
        successMessage.querySelector('p').textContent = '✓ ' + message;
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    /**
     * Show loading state
     */
    function setLoading(isLoading) {
        if (isLoading) {
            loadingMessage.style.display = 'block';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi en cours...';
        } else {
            loadingMessage.style.display = 'none';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer le message';
        }
    }

    /**
     * Client-side validation
     */
    function validateForm() {
        clearAllErrors();
        successMessage.style.display = 'none';

        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        let isValid = true;

        if (!name) {
            showError('contactName', 'Le nom est obligatoire');
            isValid = false;
        } else if (name.length < 2) {
            showError('contactName', 'Le nom doit contenir au moins 2 caractères');
            isValid = false;
        }

        if (!email) {
            showError('contactEmail', 'L\'email est obligatoire');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('contactEmail', 'Veuillez entrer une adresse email valide');
            isValid = false;
        }

        if (phone && !validatePhone(phone)) {
            showError('contactPhone', 'Format de téléphone invalide');
            isValid = false;
        }

        if (!subject) {
            showError('contactSubject', 'L\'objet est obligatoire');
            isValid = false;
        } else if (subject.length < 3) {
            showError('contactSubject', 'L\'objet doit contenir au moins 3 caractères');
            isValid = false;
        }

        if (!message) {
            showError('contactMessage', 'Le message est obligatoire');
            isValid = false;
        } else if (message.length < 10) {
            showError('contactMessage', 'Le message doit contenir au moins 10 caractères');
            isValid = false;
        } else if (message.length > 5000) {
            showError('contactMessage', 'Le message est trop long (maximum 5000 caractères)');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Form submission handler
     */
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Client-side validation
        if (!validateForm()) {
            // Focus on first error field
            const firstError = form.querySelector('[aria-invalid="true"]');
            if (firstError) firstError.focus();
            return;
        }

        // Show loading state
        setLoading(true);

        try {
            // Prepare form data
            const formData = new FormData(form);

            // Send AJAX request to PHP backend
            const response = await fetch('send-contact.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                // Show success message
                showSuccess(result.message);
                
                // Reset form
                form.reset();
                
                // Clear any remaining errors
                clearAllErrors();
            } else {
                // Handle validation errors from server
                if (result.errors) {
                    Object.keys(result.errors).forEach(field => {
                        const fieldId = 'contact' + field.charAt(0).toUpperCase() + field.slice(1);
                        showError(fieldId, result.errors[field]);
                    });
                    
                    // Focus on first error
                    const firstError = form.querySelector('[aria-invalid="true"]');
                    if (firstError) firstError.focus();
                } else {
                    // Show general error message
                    alert('❌ ' + (result.message || 'Une erreur est survenue'));
                }
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert('❌ Une erreur de connexion est survenue. Veuillez vérifier votre connexion internet et réessayer.');
        } finally {
            // Hide loading state
            setLoading(false);
        }
    });

    /**
     * Clear errors on input
     */
    ['contactName', 'contactEmail', 'contactOrganisme', 'contactPhone', 'contactSubject', 'contactMessage'].forEach(fieldId => {
        const element = document.getElementById(fieldId);
        if (element) {
            element.addEventListener('input', () => clearError(fieldId));
        }
    });

    /**
     * Load contact email from config (optional)
     */
    async function loadContactEmail() {
        try {
            const response = await fetch('./data/config.json');
            const config = await response.json();
            
            if (config.contactEmail) {
                const emailLink = document.getElementById('contactEmailLink');
                if (emailLink) {
                    emailLink.textContent = config.contactEmail;
                    emailLink.href = `mailto:${config.contactEmail}`;
                }
            }
        } catch (error) {
            console.error('Could not load config:', error);
        }
    }

    loadContactEmail();
});
