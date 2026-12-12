
function openPopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        popup.style.display = "flex";
    }
}

function closePopup() {
    document.querySelectorAll(".popup").forEach(function(popup) {
        popup.style.display = "none";
    });
}

// Close a popup when the user clicks on its dark background
document.querySelectorAll(".popup").forEach(function(popup) {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            closePopup();
        }
    });
});

// Close a popup when the Escape key is pressed
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePopup();
    }
});
