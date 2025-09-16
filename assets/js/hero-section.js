function animateHeroHeadingSlide() {
    const DELAY = 4000;
    let currentindex = 0;
    const headings = document.querySelectorAll(".hero-heading-slider-wrapper > h1");
    const bullets = document.querySelectorAll(".hero-heading-slider-wrapper > div > span");

    setInterval(() => {
        currentindex++;
        currentindex = currentindex >= headings.length ? 0 : currentindex;
        for (let i = 0; i < headings.length; i++) {
            headings[i].classList.remove("active");
            bullets[i].classList.remove("active");
        }

        headings[currentindex].classList.add("active");
        bullets[currentindex].classList.add("active");
    }, DELAY)
}

function autoScrollLogo () {
    const imagesList = [
        "./assets/images/carriculums-logos/2.png",
        "./assets/images/carriculums-logos/1.png",
        "./assets/images/carriculums-logos/3.png",
    ];
    
    const mainWrapper = document.querySelector('.carriculam-slider-wrapper > div');
    const innerWrapper = document.createElement("div");
    mainWrapper.append(innerWrapper);
    
    for (const url of [...imagesList, ...imagesList, ...imagesList]) {
        const singleItem = document.createElement("div");
        singleItem.classList.add("item");
        const image = document.createElement("img");
        image.src = url;

        singleItem.append(image);
        innerWrapper.append(singleItem);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    animateHeroHeadingSlide();
    autoScrollLogo();
})