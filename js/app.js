document.addEventListener('DOMContentLoaded', () => {
    const display = document.getElementById('display');
    const buttons = document.getElementById('buttons');

    buttons.addEventListener('click', (e) => {
        if (!e.target.classList.contains('btn')) return;

        const value = e.target.innerText;

        if (value === 'C') {
            display.innerText = '0';
        } else if (value === '=') {
            // Логіку обчислення додамо в наступних гілках фіч
            display.innerText = 'Calculated';
        } else {
            if (display.innerText === '0') {
                display.innerText = value;
            } else {
                display.innerText += value;
            }
        }
    });
});
const scientificMath = {
    sqrt: (x) => Math.sqrt(x),
    pow: (x, y) => Math.pow(x, y)
};
const trigMath = {
    sin: (x) => Math.sin(x),
    cos: (x) => Math.cos(x),
    tan: (x) => Math.tan(x)
};