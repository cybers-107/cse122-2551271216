const weekdays = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy"
];

const form = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const yearOutput = document.getElementById("calendar-year");
const monthOutput = document.getElementById("calendar-month");
const dayOutput = document.getElementById("calendar-day");
const weekdayOutput = document.getElementById("calendar-weekday");
const greetingOutput = document.getElementById("greeting");
const errorOutput = document.getElementById("error-message");

function getGreetingByHour(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function updateGreeting() {
    const now = new Date();
    greetingOutput.textContent = getGreetingByHour(now.getHours());
}

function renderCalendar(day, month, year) {
    const selectedDate = new Date(year, month - 1, day);
    if (
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate.getFullYear() !== year ||
        selectedDate.getMonth() !== month - 1 ||
        selectedDate.getDate() !== day
    ) {
        errorOutput.textContent = "Ngày, tháng, năm không hợp lệ. Vui lòng nhập lại.";
        return;
    }

    errorOutput.textContent = "";
    yearOutput.textContent = String(selectedDate.getFullYear());
    monthOutput.textContent = "Tháng " + (selectedDate.getMonth() + 1);
    dayOutput.textContent = String(selectedDate.getDate());
    weekdayOutput.textContent = weekdays[selectedDate.getDay()];
    updateGreeting();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const day = Number.parseInt(dayInput.value, 10);
    const month = Number.parseInt(monthInput.value, 10);
    const year = Number.parseInt(yearInput.value, 10);

    if (!day || !month || !year) {
        errorOutput.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng và Năm.";
        return;
    }

    renderCalendar(day, month, year);
});

const today = new Date();
dayInput.value = String(today.getDate());
monthInput.value = String(today.getMonth() + 1);
yearInput.value = String(today.getFullYear());
renderCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
