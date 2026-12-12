
function openPopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        document.querySelectorAll(".popup").forEach(function(item) {
            item.style.display = "none";
        });

        popup.style.display = "flex";
    }
}

function closePopup() {
    document.querySelectorAll(".popup").forEach(function(popup) {
        popup.style.display = "none";
    });
}

// Close popup when clicking outside its content
document.querySelectorAll(".popup").forEach(function(popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            closePopup();
        }
    });
});

// Close popup using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePopup();
    }
});
