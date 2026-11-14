    function openPopup(id) {
    document.getElementById(id).style.display = "flex";
}

function closePopup() {
    document.querySelectorAll(".popup").forEach(function(popup) {
        popup.style.display = "none";
    });
}
