const registerForm = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(groupId, feedbackId, isValid, message) {
    const group = document.getElementById(groupId);
    const feedback = document.getElementById(feedbackId);
    group.classList.remove("valid", "invalid");
    group.classList.add(isValid ? "valid" : "invalid");
    feedback.textContent = (isValid ? "✓ " : "✗ ") + message;
    return isValid;
}

function validateFullname() {
    const value = fullnameInput.value.trim();
    if (!value) {
        return setFieldState("group-fullname", "feedback-fullname", false, "Họ và tên không được để trống");
    }
    return setFieldState("group-fullname", "feedback-fullname", true, "Hợp lệ");
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
        return setFieldState("group-email", "feedback-email", false, "Email không được để trống");
    }
    if (!emailPattern.test(value)) {
        return setFieldState("group-email", "feedback-email", false, "Email không hợp lệ (thiếu tên miền)");
    }
    return setFieldState("group-email", "feedback-email", true, "Hợp lệ");
}

function validatePassword() {
    const value = passwordInput.value;
    if (value.length < 6) {
        return setFieldState("group-password", "feedback-password", false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setFieldState("group-password", "feedback-password", true, "Hợp lệ");
}

function validateConfirm() {
    const passwordValue = passwordInput.value;
    const confirmValue = confirmInput.value;
    if (!confirmValue) {
        return setFieldState("group-confirm", "feedback-confirm", false, "Vui lòng xác nhận lại mật khẩu");
    }
    if (confirmValue !== passwordValue) {
        return setFieldState("group-confirm", "feedback-confirm", false, "Mật khẩu xác nhận không khớp");
    }
    return setFieldState("group-confirm", "feedback-confirm", true, "Hợp lệ");
}

fullnameInput.addEventListener("blur", validateFullname);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", function () {
    validatePassword();
    if (confirmInput.value) {
        validateConfirm();
    }
});
confirmInput.addEventListener("blur", validateConfirm);

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const okName = validateFullname();
    const okEmail = validateEmail();
    const okPass = validatePassword();
    const okConfirm = validateConfirm();

    formStatus.classList.remove("success", "error");
    if (okName && okEmail && okPass && okConfirm) {
        formStatus.classList.add("success");
        formStatus.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
        formStatus.classList.add("error");
        formStatus.textContent = "✗ Vui lòng kiểm tra và sửa các thông tin chưa hợp lệ.";
    }
});
