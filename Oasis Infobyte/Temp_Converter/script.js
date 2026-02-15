const temperatureInput = document.getElementById('temperature');
const unitSelect = document.getElementById('unit');
const convertBtn = document.getElementById('convert-btn');
const resultContainer = document.getElementById('result');
const errorContainer = document.getElementById('error-msg');

convertBtn.addEventListener('click', () => {
    const temperature = parseFloat(temperatureInput.value);
    const unit = unitSelect.value;

    if (isNaN(temperature)) {
        errorContainer.textContent = 'Please enter a valid number for the temperature.';
        resultContainer.textContent = '';
        return;
    }

    errorContainer.textContent = '';
    let convertedTemperatures = '';

    if (unit === 'celsius') {
        const fahrenheit = (temperature * 9/5) + 32;
        const kelvin = temperature + 273.15;
        convertedTemperatures = `${fahrenheit.toFixed(2)} °F / ${kelvin.toFixed(2)} K`;
    } else if (unit === 'fahrenheit') {
        const celsius = (temperature - 32) * 5/9;
        const kelvin = (temperature - 32) * 5/9 + 273.15;
        convertedTemperatures = `${celsius.toFixed(2)} °C / ${kelvin.toFixed(2)} K`;
    } else if (unit === 'kelvin') {
        const celsius = temperature - 273.15;
        const fahrenheit = (temperature - 273.15) * 9/5 + 32;
        convertedTemperatures = `${celsius.toFixed(2)} °C / ${fahrenheit.toFixed(2)} °F`;
    }

    resultContainer.textContent = `Converted Temperature: ${convertedTemperatures}`;
});