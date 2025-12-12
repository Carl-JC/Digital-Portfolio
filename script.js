// let menuIcon = document.querySelector("#menu-icon");
// let navbar = document.querySelector(".navbar");

// menuIcon.onclick = () => {
//   menuIcon.classList.toggle("bx-x");
//   navbar.classList.toggle("active");
// };

// let certCard = document.querySelector(".cert-box");

let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

// -------------------------
// CERTIFICATE MODAL FEATURE
// -------------------------

const certBoxes = document.querySelectorAll(".cert-box");
const modal = document.getElementById("cert-modal");
const modalImg = document.getElementById("cert-img");
const closeBtn = document.querySelector(".close-modal");

// Add different images for each card
const certImages = ["certificate-java.png", "certificate-system.png"];

certBoxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = certImages[index]; // Load corresponding image
  });
});

// Close modal
closeBtn.onclick = () => {
  modal.style.display = "none";
};

// Close when clicking outside the image
window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
