const searchInput = document.getElementById("searchInput");
const items = document.querySelectorAll(".content-item");

searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    items.forEach(item =>
        item.style.display = item.textContent.toLowerCase().includes(q) ? "block" : "none"
    );
});

const buttons = document.querySelectorAll(".readMoreBtn");
const modal = document.getElementById("readMoreModal");
const modalText = document.getElementById("modalText");
const close = document.getElementById("closeContentModal");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        modal.style.display = "block";
        modalText.textContent = btn.dataset.fulltext;
    });
});

close.addEventListener("click", () => modal.style.display = "none");
