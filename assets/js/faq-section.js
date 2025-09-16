function faqToggleAction (index) {
    const contents = document.querySelectorAll(".faq-section > div > .single-item > .content");
    const trigger = document.querySelectorAll(".faq-section > div > .single-item > button");

    for (let i = 0; i < trigger.length; i++) {
        trigger[i].addEventListener("click", () => {
            if (contents[i]) {
                if (contents[i].classList.contains("active")) {
                    contents[i].classList.remove("active");
                } else {
                    contents[i].classList.add("active");
                }
            }
        })
    }
}

window.addEventListener("DOMContentLoaded", () => {
    faqToggleAction();
})