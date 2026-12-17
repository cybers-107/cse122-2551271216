const toggleButton = document.getElementById("theme-toggle");
const modeStatus = document.getElementById("mode-status");

function syncStatus() {
    const isDark = document.body.classList.contains("dark");
    toggleButton.setAttribute("aria-checked", String(isDark));
    modeStatus.textContent = isDark
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

const savedTheme = localStorage.getItem("theme-mode");
if (savedTheme === "light") {
    document.body.classList.remove("dark");
} else if (savedTheme === "dark") {
    document.body.classList.add("dark");
}
syncStatus();

toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme-mode", isDark ? "dark" : "light");
    syncStatus();
});
