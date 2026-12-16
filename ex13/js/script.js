const hourTens = document.getElementById("hour-tens");
const hourOnes = document.getElementById("hour-ones");
const minTens = document.getElementById("min-tens");
const minOnes = document.getElementById("min-ones");
const secTens = document.getElementById("sec-tens");
const secOnes = document.getElementById("sec-ones");
const greetingText = document.getElementById("greeting-text");

function getDigitImagePath(digit) {
    return "images/0" + digit + ".gif";
}

function setTwoDigits(value, tensImg, onesImg) {
    const tens = Math.floor(value / 10);
    const ones = value % 10;
    tensImg.src = getDigitImagePath(tens);
    tensImg.alt = String(tens);
    onesImg.src = getDigitImagePath(ones);
    onesImg.alt = String(ones);
}

function getGreeting(hour) {
    if (hour < 12) {
        return "Chào buổi sáng";
    }
    if (hour < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setTwoDigits(hours, hourTens, hourOnes);
    setTwoDigits(minutes, minTens, minOnes);
    setTwoDigits(seconds, secTens, secOnes);
    greetingText.textContent = getGreeting(hours);
}

updateClock();
setInterval(updateClock, 1000);
