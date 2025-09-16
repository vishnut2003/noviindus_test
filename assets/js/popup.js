function openFormPopup () {
    const popupElement = document.querySelector(".popup-overlay");
    popupElement.classList.add("active");
}

function closeFormPopup () {
    const popupElement = document.querySelector(".popup-overlay");
    popupElement.classList.remove("active");
}