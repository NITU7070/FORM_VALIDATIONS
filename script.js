const form = document.getElementById('personalForm');
const successAlert = document.getElementById('successAlert');

// NAME VALIDATION
const nameInput = document.getElementById('name');
nameInput.addEventListener('input', validateName);

function validateName() {
    const value = nameInput.value.trim();
    const nameError = document.getElementById('nameError');
    const nameSuccess = document.getElementById('nameSuccess');

    // Check for numbers
    if (/\d/.test(value)) {
        nameError.textContent = '❌ Numbers not allowed in name';
        nameError.style.display = 'block';
        nameSuccess.style.display = 'none';
        return false;
    }

    // Check for special characters
    if (!/^[a-zA-Z\s]*$/.test(value) && value.length > 0) {
        nameError.textContent = '❌ Only alphabets and spaces allowed';
        nameError.style.display = 'block';
        nameSuccess.style.display = 'none';
        return false;
    }

    // Count alphabets only (excluding spaces)
    const alphabetCount = value.replace(/\s/g, '').length;
    if (alphabetCount < 3 && value.length > 0) {
        nameError.textContent = '❌ Name must have at least 3 alphabets';
        nameError.style.display = 'block';
        nameSuccess.style.display = 'none';
        return false;
    }

    if (alphabetCount >= 3) {
        nameError.style.display = 'none';
        nameSuccess.textContent = '✓ Valid name';
        nameSuccess.style.display = 'block';
        return true;
    }

    nameError.style.display = 'none';
    nameSuccess.style.display = 'none';
    return false;
}

// AGE VALIDATION
const ageInput = document.getElementById('age');
ageInput.addEventListener('input', validateAge);

function validateAge() {
    const value = ageInput.value.trim();
    const ageError = document.getElementById('ageError');
    const ageSuccess = document.getElementById('ageSuccess');

    // Check if only numbers
    if (!/^\d*$/.test(value) && value.length > 0) {
        ageError.textContent = '❌ Only numbers allowed';
        ageError.style.display = 'block';
        ageSuccess.style.display = 'none';
        return false;
    }

    if (value.length > 0 && parseInt(value) > 0) {
        ageError.style.display = 'none';
        ageSuccess.textContent = '✓ Valid age';
        ageSuccess.style.display = 'block';
        return true;
    }

    if (value.length > 0 && parseInt(value) === 0) {
        ageError.textContent = '❌ Age must be greater than 0';
        ageError.style.display = 'block';
        ageSuccess.style.display = 'none';
        return false;
    }

    ageError.style.display = 'none';
    ageSuccess.style.display = 'none';
    return false;
}

// ADDRESS VALIDATION
const addressInput = document.getElementById('address');
addressInput.addEventListener('input', validateAddress);

function validateAddress() {
    const value = addressInput.value.trim();
    const addressError = document.getElementById('addressError');
    const addressSuccess = document.getElementById('addressSuccess');

    if (value.length < 20 && value.length > 0) {
        addressError.textContent = '❌ Address must be at least 20 characters';
        addressError.style.display = 'block';
        addressSuccess.style.display = 'none';
        return false;
    }

    if (value.length >= 20) {
        addressError.style.display = 'none';
        addressSuccess.textContent = '✓ Valid address';
        addressSuccess.style.display = 'block';
        return true;
    }

    addressError.style.display = 'none';
    addressSuccess.style.display = 'none';
    return false;
}

// CONTACT VALIDATION
const contactInput = document.getElementById('contact');
contactInput.addEventListener('input', validateContact);

function validateContact() {
    const value = contactInput.value.trim();
    const contactError = document.getElementById('contactError');
    const contactSuccess = document.getElementById('contactSuccess');

    // Check for non-digits
    if (!/^\d*$/.test(value) && value.length > 0) {
        contactError.textContent = '❌ Only numbers allowed';
        contactError.style.display = 'block';
        contactSuccess.style.display = 'none';
        return false;
    }

    // Check length
    if (value.length > 0 && value.length !== 10) {
        contactError.textContent = '❌ Mobile number must be exactly 10 digits';
        contactError.style.display = 'block';
        contactSuccess.style.display = 'none';
        return false;
    }

    // Check if starts with valid digit (0-9)
    if (value.length === 10 && value[0] === '0') {
        contactError.textContent = '❌ Mobile number cannot start with 0';
        contactError.style.display = 'block';
        contactSuccess.style.display = 'none';
        return false;
    }

    if (value.length === 10) {
        contactError.style.display = 'none';
        contactSuccess.textContent = '✓ Valid mobile number';
        contactSuccess.style.display = 'block';
        return true;
    }

    contactError.style.display = 'none';
    contactSuccess.style.display = 'none';
    return false;
}

// EMAIL VALIDATION
const emailInput = document.getElementById('email');
emailInput.addEventListener('input', validateEmail);

function validateEmail() {
    const value = emailInput.value.trim();
    const emailError = document.getElementById('emailError');
    const emailSuccess = document.getElementById('emailSuccess');

    // Must have @ symbol
    if (value.length > 0 && !value.includes('@')) {
        emailError.textContent = '❌ Email must contain @ symbol';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    // Must have . (dot)
    if (value.length > 0 && !value.includes('.')) {
        emailError.textContent = '❌ Email must contain . (dot)';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    // Cannot have spaces
    if (value.length > 0 && value.includes(' ')) {
        emailError.textContent = '❌ Email cannot contain spaces';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    // Check @ comes before .
    if (value.length > 0 && value.indexOf('@') > value.lastIndexOf('.')) {
        emailError.textContent = '❌ Invalid email format';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    // Must have at least one character before @
    if (value.length > 0 && value.indexOf('@') === 0) {
        emailError.textContent = '❌ Email must have name before @';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    // Must have at least one character between @ and .
    const atIndex = value.indexOf('@');
    const dotIndex = value.lastIndexOf('.');
    if (value.length > 0 && dotIndex - atIndex < 2) {
        emailError.textContent = '❌ Invalid domain format';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.length > 0 && !emailRegex.test(value)) {
        emailError.textContent = '❌ Invalid email format (use: name@domain.com)';
        emailError.style.display = 'block';
        emailSuccess.style.display = 'none';
        return false;
    }

    if (emailRegex.test(value)) {
        emailError.style.display = 'none';
        emailSuccess.textContent = '✓ Valid email';
        emailSuccess.style.display = 'block';
        return true;
    }

    emailError.style.display = 'none';
    emailSuccess.style.display = 'none';
    return false;
}

// FORM SUBMISSION
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const address = addressInput.value.trim();
    const contact = contactInput.value.trim();
    const email = emailInput.value.trim();

    // Validate all fields
    const isNameValid = validateName();
    const isAgeValid = validateAge();
    const isAddressValid = validateAddress();
    const isContactValid = validateContact();
    const isEmailValid = validateEmail();
    const isGenderValid = gender !== null;
    if (!isGenderValid) {
        document.getElementById('genderError').textContent = '❌ Please select a gender';
        document.getElementById('genderError').style.display = 'block';
    } else {
        document.getElementById('genderError').style.display = 'none';
    }
    if (isNameValid && isAgeValid && isGenderValid && isAddressValid && isContactValid && isEmailValid) {
        // Show success message
        successAlert.textContent = '✓ Form Submitted Successfully!';
        successAlert.style.display = 'block';
        // Log data
        console.log({
            name: name,
            age: age,
            gender: gender.value,
            address: address,
            contact: contact,
            email: email
        });

        // Reset form
        setTimeout(() => {
            form.reset();
            successAlert.style.display = 'none';
            document.querySelectorAll('.validation-message').forEach(el => el.style.display = 'none');
        }, 2000);
    } else {
        alert('❌ Please fill all fields correctly!');
    }
});