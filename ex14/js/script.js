const cards = document.querySelectorAll(".wonder-card");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(card) {
    const img = card.querySelector("img");
    const title = card.querySelector("h2");
    const desc = card.querySelector("p");

    lightboxImage.src = img.getAttribute("src");
    lightboxImage.alt = img.alt;
    lightboxTitle.textContent = title.textContent;
    lightboxDesc.textContent = desc.textContent;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
}

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        openLightbox(card);
    });
});

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});
