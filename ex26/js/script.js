const clubForm = document.getElementById("frmClb");
const fullNameInput = document.getElementById("hoTen");
const studentIdInput = document.getElementById("maSv");
const classSelect = document.getElementById("lop");
const resultBox = document.getElementById("ketQua");

clubForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!clubForm.checkValidity()) {
        clubForm.reportValidity();
        resultBox.classList.add("d-none");
        return;
    }

    const fullName = fullNameInput.value.trim();
    const studentId = studentIdInput.value.trim();
    const className = classSelect.value;
    const selectedSkill = clubForm.querySelector('input[name="kn"]:checked');
    const skillText = selectedSkill ? selectedSkill.value : "";

    resultBox.textContent = "Đăng ký thành công: " + fullName + " (" + studentId + " - " + className + ") | Kỹ năng: " + skillText;
    resultBox.classList.remove("d-none");
});

clubForm.addEventListener("reset", function () {
    resultBox.textContent = "";
    resultBox.classList.add("d-none");
});
