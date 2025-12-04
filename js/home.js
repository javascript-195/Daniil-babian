const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    nav.classList.toggle("nav-active");
});

let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
    slides.forEach((s,i)=> s.style.display = i === slideIndex ? "block" : "none");
    slideIndex = (slideIndex + 1) % slides.length;
}
setInterval(showSlides, 3000);
showSlides();

const apiBtn = document.getElementById("loadCarsBtn");
const modal = document.getElementById("apiModal");
const closeModal = document.getElementById("closeModal");
const apiContent = document.getElementById("apiContent");

apiBtn.addEventListener("click", async () => {
    modal.style.display = "block";
    apiContent.textContent = "Loading...";
    const res = await fetch("https://vpic.nhtsa.dot.gov/api/vehicles/getallmakes?format=json");
    const data = await res.json();
    apiContent.textContent = "Total models: " + data.Results.length;
});

closeModal.addEventListener("click", () => modal.style.display = "none");
