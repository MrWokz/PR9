document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.getElementById('buttons');

    // Базова функція обчислень
    function calculate(expression) {
        if (!expression || expression.trim() === '') return 0;
        try {
            return eval(expression);
        } catch (error) {
            return 'Error';
        }
    }

    buttons.addEventListener('click', (e) => {
        if (!e.target.classList.contains('btn')) return;

        const value = e.target.innerText;

        if (value === 'C') {
            display.innerText = '0';
        } else if (value === '=') {
            display.innerText = calculate(display.innerText);
        } else {
            if (display.innerText === '0' || display.innerText === 'Error') {
                display.innerText = value;
            } else {
                display.innerText += value;
            }
        }
    });
});