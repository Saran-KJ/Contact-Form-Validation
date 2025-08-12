document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMessage = document.getElementById('successMessage');
    const resetBtn = document.getElementById('resetBtn');

    // Validation regex patterns
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nameRegex = /^[a-zA-Z\s'-]+$/;  // Only letters, spaces, hyphens, and apostrophes

    // Store original values to restore on reset
    const originalValues = {
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value
    };

    form.addEventListener('submit', function(event) {
        // Reset previous errors
        resetErrors();
        
        let isValid = true;

        // Validate name
        const nameValue = nameInput.value.trim();
        if (nameValue === '') {
            showError(nameInput, nameError, 'Name is required');
            isValid = false;
        } else if (!nameRegex.test(nameValue)) {
            showError(nameInput, nameError, 'Name can only contain letters, spaces, hyphens, and apostrophes');
            isValid = false;
        }

        // Validate email
        const emailValue = emailInput.value.trim();
        if (emailValue === '') {
            showError(emailInput, emailError, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate message
        const messageValue = messageInput.value.trim();
        if (messageValue === '') {
            showError(messageInput, messageError, 'Message is required');
            isValid = false;
        }

        // If form is valid, show success message
        if (isValid) {
            event.preventDefault(); // Prevent actual form submission
            form.style.display = 'none';
            successMessage.style.display = 'block';
        } else {
            event.preventDefault(); // Prevent form submission if invalid
        }
    });

    // Handle form reset
    resetBtn.addEventListener('click', function() {
        // Reset form to original values
        nameInput.value = originalValues.name;
        emailInput.value = originalValues.email;
        messageInput.value = originalValues.message;
        
        // Clear errors
        resetErrors();
        
        // Show form again if hidden
        form.style.display = 'block';
        successMessage.style.display = 'none';
    });

    // Real-time validation for email
    emailInput.addEventListener('input', function() {
        const emailValue = emailInput.value.trim();
        if (emailValue !== '' && !emailRegex.test(emailValue)) {
            showError(emailInput, emailError, 'Please enter a valid email address');
        } else {
            emailInput.classList.remove('error-field');
            emailError.textContent = '';
        }
    });

    // Real-time validation for name
    nameInput.addEventListener('input', function() {
        const nameValue = nameInput.value.trim();
        if (nameValue !== '' && !nameRegex.test(nameValue)) {
            showError(nameInput, nameError, 'Name can only contain letters, spaces, hyphens, and apostrophes');
        } else {
            nameInput.classList.remove('error-field');
            nameError.textContent = '';
        }
    });

    function showError(input, errorElement, message) {
        input.classList.add('error-field');
        errorElement.textContent = message;
    }

    function resetErrors() {
        // Remove error classes
        nameInput.classList.remove('error-field');
        emailInput.classList.remove('error-field');
        messageInput.classList.remove('error-field');
        
        // Clear error messages
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
    }
});