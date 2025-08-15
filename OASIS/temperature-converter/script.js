function convertTemp() {
    const temp = parseFloat(document.getElementById('tempInput').value);
    const unit = document.getElementById('unitInput').value;
    const resultDiv = document.getElementById('result');
    if (isNaN(temp)) {
        resultDiv.textContent = 'Please enter a valid number.';
        return;
    }
    let c, f, k, result = '';
    if (unit === 'C') {
        f = (temp * 9/5) + 32;
        k = temp + 273.15;
        result = `${temp} °C = ${f.toFixed(2)} °F = ${k.toFixed(2)} K`;
    } else if (unit === 'F') {
        c = (temp - 32) * 5/9;
        k = c + 273.15;
        result = `${temp} °F = ${c.toFixed(2)} °C = ${k.toFixed(2)} K`;
    } else if (unit === 'K') {
        c = temp - 273.15;
        f = (c * 9/5) + 32;
        result = `${temp} K = ${c.toFixed(2)} °C = ${f.toFixed(2)} °F`;
    }
    resultDiv.textContent = result;
}
