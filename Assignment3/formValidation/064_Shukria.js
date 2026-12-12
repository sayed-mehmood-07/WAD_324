document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('orderForm');
    const totalBox = document.getElementById('totalBox');
    const successBox = document.getElementById('successBox');

    const nameRegex = /^[A-Za-z][A-Za-z .'-]{2,39}$/;         
    const emailRegex = /^[A-Za-z0-9._-]+@[A-Za-z0-9-]+\.[A-Za-z.]{2,}$/;
    const phoneRegex = /^(\+92|0)3[0-9]{9}$/;

    const fields = [
        {
            groupId: 'group-customer',
            elements: [form.elements.customer],
            check: function () {
                const v = form.elements.customer.value.trim();
                if (v === '') { return 'Please enter the customer name.'; }
                if (!nameRegex.test(v)) { return 'Name must start with a letter and be 3-40 characters.'; }
                return '';
            }
        },
        {
            groupId: 'group-email',
            elements: [form.elements.email],
            check: function () {
                const v = form.elements.email.value.trim();
                if (v === '') { return 'Please enter your email.'; }
                if (!emailRegex.test(v)) { return 'That email format is not valid.'; }
                return '';
            }
        },
        {
            groupId: 'group-phone',
            elements: [form.elements.phone],
            check: function () {
                const v = form.elements.phone.value.trim();
                if (v === '') { return 'Please enter your phone number.'; }
                if (!phoneRegex.test(v)) { return 'Phone must be 03XXXXXXXXX or +923XXXXXXXXX.'; }
                return '';
            }
        },
        {
            groupId: 'group-item',
            elements: [form.elements.foodItem],
            check: function () {
                if (form.elements.foodItem.value === '') { return 'Please choose a food item.'; }
                return '';
            }
        },
        {
            groupId: 'group-quantity',
            elements: [form.elements.quantity],
            check: function () {
                const v = form.elements.quantity.value.trim();
                if (v === '') { return 'Please enter the quantity.'; }
                const n = Number(v);
                if (isNaN(n) || n % 1 !== 0) { return 'Quantity must be a whole number.'; }
                if (n < 1 || n > 20) { return 'Quantity must be between 1 and 20.'; }
                return '';
            }
        },
        {
            groupId: 'group-orderType',
            elements: form.querySelectorAll('input[name="orderType"]'),   // a radio group has several elements
            check: function () {
                if (form.querySelector('input[name="orderType"]:checked') === null) {
                    return 'Please select Dine-in or Takeaway.';
                }
                return '';
            }
        },
        {
            groupId: 'group-sauces',
            elements: form.querySelectorAll('input[name="sauces"]'),
            check: function () {
                if (form.querySelectorAll('input[name="sauces"]:checked').length === 0) {
                    return 'Select at least one sauce option.';
                }
                return '';
            }
        }
    ];

    function runField(field) {
        const group = document.getElementById(field.groupId);
        const message = field.check();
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

    function updateTotal() {
        const option = form.elements.foodItem.options[form.elements.foodItem.selectedIndex];
        const price = Number(option.dataset.price);
        const qty = Number(form.elements.quantity.value);
        let total = 0;
        if (!isNaN(price) && !isNaN(qty) && qty > 0) {
            total = price * qty;
        }
        totalBox.textContent = 'Order total: Rs ' + total.toLocaleString('en-US');
    }

    fields.forEach(function (field) {
        const group = document.getElementById(field.groupId);

        field.elements.forEach(function (el) {
            el.addEventListener('focus', function () {            
                group.classList.add('focused');
            });
            el.addEventListener('blur', function () {             
                group.classList.remove('focused');
                runField(field);
            });
            el.addEventListener('change', function () {           
                runField(field);
                updateTotal();
            });
        });
    });

    form.elements.quantity.addEventListener('input', updateTotal);

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const results = fields.map(field => runField(field));    
        const invalid = results.filter(ok => !ok).length;

        if (invalid > 0) {
            alert('Your order has ' + invalid + ' problem(s). Please check the red fields.');
            successBox.classList.remove('show');
            return;
        }

        const summary = form.elements.quantity.value + ' x ' + form.elements.foodItem.value + ' for ' + form.elements.customer.value.trim() + '. ' + totalBox.textContent;
        form.reset();
        alert('Order received!\n' + summary);
        successBox.textContent = 'Thank you! Your order was placed: ' + summary;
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
        totalBox.textContent = 'Order total: Rs 0';
    });
});
