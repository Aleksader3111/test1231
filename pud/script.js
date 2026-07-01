const modal = document.getElementById("contactModal");
const openContact = document.getElementById("openContact");
const closeContact = document.getElementById("closeContact");
const infoBox = document.getElementById("infoBox");
const body = document.body;

/* OPEN MODAL */
openContact.addEventListener("click", () => {
modal.style.display = "block";
body.classList.add("contact-active");
});

/* CLOSE FUNCTION */
function closeModal(){
modal.style.display = "none";
body.classList.remove("contact-active");
}

/* CLOSE BUTTON */
closeContact.addEventListener("click", closeModal);

/* CLICK OUTSIDE */
window.addEventListener("click", (e) => {
if (e.target === modal) closeModal();
});

/* ESC CLOSE */
document.addEventListener("keydown", (e) => {
if (e.key === "Escape") closeModal();
});

/* SERVICES CLICK PREMIUM EFFECT */
document.querySelectorAll(".card").forEach(card => {
card.addEventListener("click", () => {
const box = document.getElementById("infoBox");

box.style.opacity = "0";

setTimeout(() => {
box.innerHTML = "✨ " + card.dataset.text;
box.style.opacity = "1";
}, 120);
});
});