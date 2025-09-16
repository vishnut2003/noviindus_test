
function triggerSubmenuAction () {
    const triggerList = document.querySelectorAll(".submenu-trigger");

    for (const trigger of triggerList) {

        let isOpen = false;

        trigger.addEventListener("click", () => {
            const content = trigger.querySelector(".submenu-content");
            if (content.classList.contains("d-none")) {
                content.classList.remove("d-none");
                isOpen = true;
            } else {

                if (isOpen) {
                    return;
                }

                content.classList.add("d-none");
                isOpen = false;
            }
        })
    }
}

function openMobileMenu () {
    const menuContent = document.querySelector(".for-mobile-menu");
    if (menuContent.classList.contains("active")) {
        menuContent.classList.remove("active");
    } else {
        menuContent.classList.add("active");
    }
}

window.addEventListener("DOMContentLoaded", triggerSubmenuAction);