document.addEventListener('DOMContentLoaded', function () {

    const billInput = document.getElementById('bill');
    const peopleInput = document.getElementById('people');
    const tipSelect = document.getElementById('tip');
    const result = document.getElementById('result');
    const historyList = document.getElementById('history');

    let history = [];
    const saved = localStorage.getItem('alKaramBillHistory');
    if (saved !== null) {
        history = JSON.parse(saved);
    }

    function showHistory() {
        historyList.textContent = '';
        history.map(function (line) {
            const li = document.createElement('li');
            li.textContent = line;
            return li;
        }).forEach(function (li) {
            historyList.appendChild(li);
        });
    }

    document.getElementById('calc').addEventListener('click', function () {
        const bill = Number(billInput.value);
        const people = Number(peopleInput.value);
        const tipPercent = Number(tipSelect.value);

        billInput.classList.remove('bad');
        peopleInput.classList.remove('bad');

        // validation
        if (billInput.value.trim() === '' || isNaN(bill) || bill <= 0) {
            billInput.classList.add('bad');
            result.textContent = 'Enter a bill amount greater than 0.';
            return;
        }
        if (isNaN(people) || people < 1 || people % 1 !== 0) {
            peopleInput.classList.add('bad');
            result.textContent = 'People must be a whole number (1 or more).';
            return;
        }

        const total = bill + (bill * tipPercent) / 100;
        const perPerson = Math.ceil(total / people);

        result.textContent = 'Total with tip: Rs ' + total.toFixed(0) + '  |  Each person pays: Rs ' + perPerson;

        history.push(people + ' people, Rs ' + bill + ' + ' + tipPercent + '% tip = Rs ' + perPerson + ' each');
        localStorage.setItem('alKaramBillHistory', JSON.stringify(history));
        showHistory();
    });

    document.getElementById('clearHistory').addEventListener('click', function () {
        history = [];
        localStorage.removeItem('alKaramBillHistory');
        showHistory();
        result.textContent = '';
    });

    showHistory();
});
