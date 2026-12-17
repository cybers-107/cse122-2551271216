const roseImage = document.getElementById("rose-image");
const controls = document.getElementById("controls");
const buttons = controls.querySelectorAll(".filter-btn");

controls.addEventListener("click", function (event) {
    const clickedBtn = event.target.closest(".filter-btn");
    if (!clickedBtn) {
        return;
    }

    const selectedEffect = clickedBtn.dataset.effect;
    buttons.forEach(function (btn) {
        btn.classList.remove("active");
    });
    clickedBtn.classList.add("active");

    roseImage.className = "rose-image " + selectedEffect;
});
