document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('deliveryForm');
    const successBox = document.getElementById('successBox');

   
    const letterNameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
    const phoneRegex = /^(\+92|0)3[0-9]{9}$/;
    const postalRegex = /^[0-9]{5}$/;

    const fieldNames = ['receiver', 'email', 'phone', 'address', 'postal', 'area', 'portions', 'time', 'confirm'];

    function showMessage(name, message) {
        const group = document.getElementById('group-' + name);
        group.querySelector('.error-msg').textContent = message;
        if (message === '') {
            group.classList.remove('has-error');
            group.classList.add('is-valid');
            return true;
        }
        group.classList.remove('is-valid');
        group.classList.add('has-error');
        return false;
    }

    function validateField(name) {
        let value = '';
        if (form.elements[name] && form.elements[name].value !== undefined && name !== 'time') {
            value = form.elements[name].value.trim();
        }

        switch (name) {
            case 'receiver':
                if (value === '') { return showMessage(name, 'Receiver name is required.'); }
                if (!letterNameRegex.test(value)) { return showMessage(name, 'Use letters only, with single spaces between words.'); }
                return showMessage(name, '');

            case 'email':
                if (value === '') { return showMessage(name, 'Email is required.'); }
                if (!emailRegex.test(value)) { return showMessage(name, 'Please enter a valid email address.'); }
                return showMessage(name, '');

            case 'phone':
                if (value === '') { return showMessage(name, 'Contact number is required.'); }
                if (!phoneRegex.test(value)) { return showMessage(name, 'Use 03XXXXXXXXX or +923XXXXXXXXX.'); }
                return showMessage(name, '');

            case 'address':
                if (value === '') { return showMessage(name, 'Street address is required.'); }
                if (value.length < 10) { return showMessage(name, 'Address is too short (at least 10 characters).'); }
                return showMessage(name, '');

            case 'postal':
                if (value === '') { return showMessage(name, 'Postal code is required.'); }
                if (!postalRegex.test(value)) { return showMessage(name, 'Postal code must be exactly 5 digits.'); }
                return showMessage(name, '');

            case 'area':
                if (value === '') { return showMessage(name, 'Please select a delivery area.'); }
                return showMessage(name, '');

            case 'portions':
                if (value === '') { return showMessage(name, 'Enter the number of portions.'); }
                if (isNaN(Number(value)) || Number(value) % 1 !== 0) { return showMessage(name, 'Portions must be a whole number.'); }
                if (Number(value) < 1 || Number(value) > 50) { return showMessage(name, 'Portions must be between 1 and 50.'); }
                return showMessage(name, '');

            case 'time':
                if (form.querySelector('input[name="time"]:checked') === null) {
                    return showMessage(name, 'Please choose a delivery time.');
                }
                return showMessage(name, '');

            case 'confirm':
                if (!form.elements.confirm.checked) {
                    return showMessage(name, 'Please confirm that the address is correct.');
                }
                return showMessage(name, '');
        }
        return true;
    }

    const controls = form.querySelectorAll('input, select');

    controls.forEach(function (control) {
        const name = control.name;
        const group = document.getElementById('group-' + name);

        control.addEventListener('focus', function () {
            group.classList.add('focused');
        });
        control.addEventListener('blur', function () {
            group.classList.remove('focused');
            validateField(name);
        });
        control.addEventListener('change', function () {
            validateField(name);
        });
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let firstBad = '';
        let badCount = 0;
        fieldNames.forEach(function (name) {
            if (validateField(name) === false) {
                badCount = badCount + 1;
                if (firstBad === '') { firstBad = name; }
            }
        });

        if (badCount > 0) {
            alert('Delivery details are incomplete: ' + badCount + ' field(s) need attention.');
            successBox.classList.remove('show');
            const firstGroup = document.getElementById('group-' + firstBad);
            firstGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        const message = 'Delivery confirmed for ' + form.elements.receiver.value.trim() +
            ' in ' + form.elements.area.value + ' (' + form.querySelector('input[name="time"]:checked').value + ').';
        form.reset();
        alert(message);
        successBox.textContent = message;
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
