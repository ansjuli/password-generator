const generateBtn = document.getElementById('generate');
const passwordText = document.getElementById('password');
const lengthInput = document.getElementById('length');
const copyBtn = document.getElementById('copy');
const canvas = document.getElementById('strength-meter');
const ctx = canvas.getContext('2d');

const maxLength = 32; // max considered password length

// Draw the strength meter circle with a given percentage
function drawStrengthMeter(strengthPercent) {
    const start = -0.5 * Math.PI;
    const end = start + (strengthPercent / 100) * 2 * Math.PI;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background circle
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#ddd';
    ctx.beginPath();
    ctx.arc(50, 50, 40, 0, 2 * Math.PI);
    ctx.stroke();

    // Strength arc
    ctx.strokeStyle = '#4CAF50';
    ctx.beginPath();
    ctx.arc(50, 50, 40, start, end);
    ctx.stroke();

    // Percentage text inside
    ctx.fillStyle = 'red';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${strengthPercent}%`, 50, 50);
}

// Generate password including letters, numbers, symbols
function generatePassword(length = 12) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

// Initial draw at 0% when page loads
drawStrengthMeter(0);

generateBtn.addEventListener('click', () => {
    const length = parseInt(lengthInput.value) || 12;
    const password = generatePassword(length);
    passwordText.textContent = password;
    passwordText.style.color = 'red'; // password text red

    // Calculate strength as % based on length
    const strengthPercent = Math.min(Math.round((password.length / maxLength) * 100), 100);
    drawStrengthMeter(strengthPercent);
});

copyBtn.addEventListener('click', () => {
    if (passwordText.textContent) {
        navigator.clipboard.writeText(passwordText.textContent);
        alert('Password copied!');
    }
});