document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('registerForm');
    const successBox = document.getElementById('successBox');


    const nameRegex = /^[A-Za-z ]{3,40}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
    const phoneRegex = /^(\+92|0)3[0-9]{9}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*[0-9]).{8,}$/;


    function setStatus(groupId, message) {
        const group = document.getElementById(groupId);
        const messageBox = group.querySelector('.error-msg');

        if (message === '') {
            group.classList.remove('has-error');
            group.classList.add('is-valid');
            messageBox.textContent = '';
            return true;
        }
        group.classList.remove('is-valid');
        group.classList.add('has-error');
        messageBox.textContent = message;
        return false;
    }

    function validateName() {
        const value = form.elements.fullName.value.trim();
        if (value === '') {
            return setStatus('group-fullName', 'Full name cannot be empty.');
        }
        if (!nameRegex.test(value)) {
            return setStatus('group-fullName', 'Use 3-40 letters only (no numbers or symbols).');
        }
        return setStatus('group-fullName', '');
    }

    function validateEmail() {
        const value = form.elements.email.value.trim();
        if (value === '') {
            return setStatus('group-email', 'Email cannot be empty.');
        }
        if (!emailRegex.test(value)) {
            return setStatus('group-email', 'Enter a valid email like name@example.com.');
        }
        return setStatus('group-email', '');
    }

    function validatePhone() {
        const value = form.elements.phone.value.trim();
        if (value === '') {
            return setStatus('group-phone', 'Phone number cannot be empty.');
        }
        if (!phoneRegex.test(value)) {
            return setStatus('group-phone', 'Phone must look like 03001234567 or +923001234567.');
        }
        return setStatus('group-phone', '');
    }

    function validateAge() {
        const text = form.elements.age.value.trim();
        if (text === '') {
            return setStatus('group-age', 'Age cannot be empty.');
        }
        const age = Number(text);
        if (isNaN(age) || age % 1 !== 0) {
            return setStatus('group-age', 'Age must be a whole number.');
        }
        if (age < 16 || age > 80) {
            return setStatus('group-age', 'Age must be between 16 and 80.');
        }
        return setStatus('group-age', '');
    }

    function validatePassword() {
        const value = form.elements.password.value;
        if (value === '') {
            return setStatus('group-password', 'Password cannot be empty.');
        }
        if (!passwordRegex.test(value)) {
            return setStatus('group-password', 'Password needs 8+ characters with a letter and a number.');
        }
        return setStatus('group-password', '');
    }

    function validateCity() {
        if (form.elements.city.value === '') {
            return setStatus('group-city', 'Please select your city.');
        }
        return setStatus('group-city', '');
    }

    function validateFavourite() {
        const chosen = form.querySelector('input[name="favourite"]:checked');
        if (chosen === null) {
            return setStatus('group-favourite', 'Please choose your favourite food.');
        }
        return setStatus('group-favourite', '');
    }

    function validateTerms() {
        if (!form.elements.terms.checked) {
            return setStatus('group-terms', 'You must accept the terms to register.');
        }
        return setStatus('group-terms', '');
    }

    const fields = [
        { element: form.elements.fullName, groupId: 'group-fullName', check: validateName },
        { element: form.elements.email,    groupId: 'group-email',    check: validateEmail },
        { element: form.elements.phone,    groupId: 'group-phone',    check: validatePhone },
        { element: form.elements.age,      groupId: 'group-age',      check: validateAge },
        { element: form.elements.password, groupId: 'group-password', check: validatePassword },
        { element: form.elements.city,     groupId: 'group-city',     check: validateCity }
    ];

    fields.forEach(function (field) {
        field.element.addEventListener('focus', function () {
            document.getElementById(field.groupId).classList.add('focused');
            document.getElementById(field.groupId).classList.remove('has-error');
        });
        field.element.addEventListener('blur', function () {
            document.getElementById(field.groupId).classList.remove('focused');
            field.check();
        });
    });

    form.elements.city.addEventListener('change', validateCity);
    form.elements.terms.addEventListener('change', validateTerms);

    const radios = form.querySelectorAll('input[name="favourite"]');
    radios.forEach(function (radio) {
        radio.addEventListener('change', validateFavourite);
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const results = [
            validateName(), validateEmail(), validatePhone(), validateAge(),
            validatePassword(), validateCity(), validateFavourite(), validateTerms()
        ];
        const errorCount = results.filter(ok => ok === false).length;

        if (errorCount > 0) {
            alert('Registration failed: please fix the ' + errorCount + ' highlighted field(s).');
            successBox.classList.remove('show');
            return;
        }

        const customerName = form.elements.fullName.value.trim();
        form.reset();
        alert('Welcome, ' + customerName + '! Your registration is complete.');
        successBox.textContent = 'Registration successful! Welcome to Al Karam Kebab, ' + customerName + '.';
        successBox.classList.add('show');
    });

   
    form.addEventListener('reset', function () {
        document.querySelectorAll('.form-group').forEach(function (group) {
            group.classList.remove('is-valid', 'has-error', 'focused');
        });
        document.querySelectorAll('.error-msg').forEach(function (box) {
            box.textContent = '';
        });
        successBox.classList.remove('show');
    });
});
