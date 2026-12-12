
window.openPopup = function(id) {
    const popup = document.getElementById(id);

    if (!popup) {
        console.error("Popup not found:", id);
        return;
    }

    document.querySelectorAll(".popup").forEach(function(item) {
        item.style.display = "none";
    });

    popup.style.display = "flex";
};

window.closePopup = function() {
    document.querySelectorAll(".popup").forEach(function(popup) {
        popup.style.display = "none";
    });
};

// Close popup when clicking outside its content
document.querySelectorAll(".popup").forEach(function(popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            window.closePopup();
        }
    });
});

// Close popup with Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        window.closePopup();
    }
});
